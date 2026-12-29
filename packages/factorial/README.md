# @corsair-dev/factorial

Manage Factorial HR employees, contracts, attendance, leave, recruiting, and company workflows.

## Install

```bash
pnpm add @corsair-dev/factorial
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `absences.get` | `factorial.api.absences.get` | `read` | This endpoint can be used to retrieve a list of absence `employee updates`. |
| `absences.list` | `factorial.api.absences.list` | `read` | This endpoint can be used to retrieve a list of absence `employee updates`. Follow the next cursor using after_id. |
| `accountingSettings.get` | `factorial.api.accountingSettings.get` | `read` | Reads a single Accounting setting. |
| `accountingSettings.list` | `factorial.api.accountingSettings.list` | `read` | Reads all Accounting settings. Follow the next cursor using after_id. |
| `accountingSettings.upsert` | `factorial.api.accountingSettings.upsert` | `destructive` | Upserts an Accounting setting. |
| `accounts.create` | `factorial.api.accounts.create` | `destructive` | Create a ledger account for the company legal_entity. To avoid duplicates use the external_id field to set the ID of the ledger account in the external system. |
| `accounts.get` | `factorial.api.accounts.get` | `read` | Fetch one or all ledger accounts for the company legal_entities. |
| `accounts.list` | `factorial.api.accounts.list` | `read` | Fetch one or all ledger accounts for the company legal_entities. Follow the next cursor using after_id. |
| `accounts.update` | `factorial.api.accounts.update` | `destructive` | Update a ledger account. |
| `additionalCompensations.create` | `factorial.api.additionalCompensations.create` | `destructive` | Creates an additional compensation for a contract version. |
| `additionalCompensations.delete` | `factorial.api.additionalCompensations.delete` | `destructive` | Deletes an additional compensation. Cascades to the linked amount strategy and (when applicable) per-worked-day definition, and re-points any compensation policies that referenced the destroyed strategy. |
| `additionalCompensations.get` | `factorial.api.additionalCompensations.get` | `read` | Retrieves additional compensations. At least one of `ids`, `contract_version_ids`, `employee_ids`, or `payroll_concept_ids` must be supplied to scope the response. |
| `additionalCompensations.list` | `factorial.api.additionalCompensations.list` | `read` | Retrieves additional compensations. At least one of `ids`, `contract_version_ids`, `employee_ids`, or `payroll_concept_ids` must be supplied to scope the response. Follow the next cursor using after_id. |
| `additionalCompensations.update` | `factorial.api.additionalCompensations.update` | `destructive` | Updates an additional compensation. Identity fields (`contract_version_id`, `payroll_concept_id`, `company_id`) are immutable once created. |
| `agreements.bulkInitiate` | `factorial.api.agreements.bulkInitiate` | `write` | Initiate the action plan for all your direct reports in a review process. If you are acting as a company, the action plan from all employees in the review process will be initiated. |
| `agreements.get` | `factorial.api.agreements.get` | `read` | Retrieves the action plans of review processes. |
| `agreements.initiate` | `factorial.api.agreements.initiate` | `write` | Initiate the action plan for a review process target ID in a review process. |
| `agreements.list` | `factorial.api.agreements.list` | `read` | Retrieves the action plans of review processes. Follow the next cursor using after_id. |
| `allowanceIncidences.create` | `factorial.api.allowanceIncidences.create` | `destructive` | Creates an allowance incidence, also known as an Allowance Adjustment in the Employee Time off Page. They are hours or days added or subtracted from the time off allowance. |
| `allowanceIncidences.delete` | `factorial.api.allowanceIncidences.delete` | `destructive` | Deletes an allowance incidence. |
| `allowanceIncidences.get` | `factorial.api.allowanceIncidences.get` | `read` | Reads a single Allowance incidence. |
| `allowanceIncidences.list` | `factorial.api.allowanceIncidences.list` | `read` | Reads all Allowance incidences. Follow the next cursor using after_id. |
| `allowanceIncidences.update` | `factorial.api.allowanceIncidences.update` | `destructive` | Updates an allowance incidence. |
| `allowances.create` | `factorial.api.allowances.create` | `destructive` | Creates a new Time off allowance. |
| `allowances.delete` | `factorial.api.allowances.delete` | `destructive` | Deletes an allowance. |
| `allowances.deleteWithAltAllowance` | `factorial.api.allowances.deleteWithAltAllowance` | `destructive` | Deletes an allowance and migrate the existing incidences in the alternative allowance. |
| `allowances.get` | `factorial.api.allowances.get` | `read` | Retrieves allowances. |
| `allowances.list` | `factorial.api.allowances.list` | `read` | Retrieves allowances. Follow the next cursor using after_id. |
| `allowances.update` | `factorial.api.allowances.update` | `destructive` | Updates an existing Time Off Allowance. |
| `allowanceStats.get` | `factorial.api.allowanceStats.get` | `read` | Retrieves the employee time off counters for a specific allowance with a reference date. Read without employee_ids it pages by employee with a cursor: limit and meta.total count employees rather than stats, so a page carries every stat those employees have, and the page parameter is not supported there - follow meta.end_cursor instead. |
| `allowanceStats.list` | `factorial.api.allowanceStats.list` | `read` | Retrieves the employee time off counters for a specific allowance with a reference date. Read without employee_ids it pages by employee with a cursor: limit and meta.total count employees rather than stats, so a page carries every stat those employees have, and the page parameter is not supported there - follow meta.end_cursor instead. Follow the next cursor using after_id. |
| `answers.create` | `factorial.api.answers.create` | `write` | Creates an Answer. |
| `answers.get` | `factorial.api.answers.get` | `read` | Reads a single Answer. |
| `answers.list` | `factorial.api.answers.list` | `read` | Reads all Answers. Follow the next cursor using after_id. |
| `applicationPhases.get` | `factorial.api.applicationPhases.get` | `read` | Reads a single Application phase. |
| `applicationPhases.list` | `factorial.api.applicationPhases.list` | `read` | Reads all Application phases. Follow the next cursor using after_id. |
| `applications.apply` | `factorial.api.applications.apply` | `destructive` | Apply to a job posting. |
| `applications.create` | `factorial.api.applications.create` | `write` | Creates an Application. |
| `applications.delete` | `factorial.api.applications.delete` | `destructive` | Deletes an Application. |
| `applications.get` | `factorial.api.applications.get` | `read` | Reads a single Application. |
| `applications.list` | `factorial.api.applications.list` | `read` | Reads all Applications. Follow the next cursor using after_id. |
| `applications.moveToPhase` | `factorial.api.applications.moveToPhase` | `write` | Move an application to a different phase within the same job posting. Triggers the same side effects as moving a candidate in the product: configured phase-change automations and emails (smart actions) are executed. |
| `applications.update` | `factorial.api.applications.update` | `write` | Updates an Application. |
| `assetCategories.get` | `factorial.api.assetCategories.get` | `read` | Reads a single Asset category. |
| `assetCategories.list` | `factorial.api.assetCategories.list` | `read` | Reads all Asset categories. Follow the next cursor using after_id. |
| `bankAccounts.createManual` | `factorial.api.bankAccounts.createManual` | `destructive` | Create a manual bank account. |
| `bankAccounts.get` | `factorial.api.bankAccounts.get` | `read` | Fetch one or all bank accounts for the company. |
| `bankAccounts.list` | `factorial.api.bankAccounts.list` | `read` | Fetch one or all bank accounts for the company. Follow the next cursor using after_id. |
| `blockedPeriods.create` | `factorial.api.blockedPeriods.create` | `destructive` | Creates a blocked period is add a range of dates during which employees cannot submit time off requests. This allows to better plan your team's work throughout the year and ensure that time off requests are in line with the company's needs. |
| `blockedPeriods.delete` | `factorial.api.blockedPeriods.delete` | `destructive` | Deletes a blocked period. |
| `blockedPeriods.get` | `factorial.api.blockedPeriods.get` | `read` | Retrieves blocked periods. |
| `blockedPeriods.list` | `factorial.api.blockedPeriods.list` | `read` | Retrieves blocked periods. Follow the next cursor using after_id. |
| `blockedPeriods.update` | `factorial.api.blockedPeriods.update` | `destructive` | Updates a blocked period. |
| `breakConfigurations.create` | `factorial.api.breakConfigurations.create` | `destructive` | Creates a Break configuration. |
| `breakConfigurations.get` | `factorial.api.breakConfigurations.get` | `read` | Reads a single Break configuration. |
| `breakConfigurations.list` | `factorial.api.breakConfigurations.list` | `read` | Reads all Break configurations. Follow the next cursor using after_id. |
| `breakConfigurations.update` | `factorial.api.breakConfigurations.update` | `write` | Updates a Break configuration. |
| `budgetOptions.get` | `factorial.api.budgetOptions.get` | `read` | Fetch budget options for the company. |
| `budgetOptions.list` | `factorial.api.budgetOptions.list` | `read` | Fetch budget options for the company. Follow the next cursor using after_id. |
| `budgetStrategies.create` | `factorial.api.budgetStrategies.create` | `write` | Creates a Budget strategy. Use a company API key for this operation. |
| `budgetStrategies.delete` | `factorial.api.budgetStrategies.delete` | `destructive` | Deletes a Budget strategy. Use a company API key for this operation. |
| `budgetStrategies.get` | `factorial.api.budgetStrategies.get` | `read` | Reads a single Budget strategy. Use a company API key for this operation. |
| `budgetStrategies.list` | `factorial.api.budgetStrategies.list` | `read` | Reads all Budget strategies. Follow the next cursor using after_id. Use a company API key for this operation. |
| `budgetStrategies.update` | `factorial.api.budgetStrategies.update` | `write` | Updates a Budget strategy. Use a company API key for this operation. |
| `candidates.create` | `factorial.api.candidates.create` | `destructive` | Creates candidates related to a particular company in an ATS. |
| `candidates.delete` | `factorial.api.candidates.delete` | `destructive` | Deletes a candidate from the ATS. |
| `candidates.get` | `factorial.api.candidates.get` | `read` | Fetches candidates data from Factorial. When using administrator-level API Credentials, all candidates associated with a company will be returned. When using non-admin level API credentials, only candidates that applied to a job for which the user is a hiring manager will be returned. |
| `candidates.list` | `factorial.api.candidates.list` | `read` | Fetches candidates data from Factorial. When using administrator-level API Credentials, all candidates associated with a company will be returned. When using non-admin level API credentials, only candidates that applied to a job for which the user is a hiring manager will be returned. Follow the next cursor using after_id. |
| `candidates.update` | `factorial.api.candidates.update` | `destructive` | Updates ATS Candidates data. |
| `candidateSources.get` | `factorial.api.candidateSources.get` | `read` | Reads a single Candidate source. |
| `candidateSources.list` | `factorial.api.candidateSources.list` | `read` | Reads all Candidate sources. Follow the next cursor using after_id. |
| `cardPayments.get` | `factorial.api.cardPayments.get` | `read` | Reads a single Card payment. Use a company API key for this operation. |
| `cardPayments.list` | `factorial.api.cardPayments.list` | `read` | Reads all Card payments. Follow the next cursor using after_id. Use a company API key for this operation. |
| `categories.get` | `factorial.api.categories.get` | `read` | Fetch expense categories and subcategories for the company. |
| `categories.list` | `factorial.api.categories.list` | `read` | Fetch expense categories and subcategories for the company. Follow the next cursor using after_id. |
| `codes.create` | `factorial.api.codes.create` | `destructive` | Creates a Code. |
| `codes.delete` | `factorial.api.codes.delete` | `destructive` | Deletes a Code. |
| `codes.list` | `factorial.api.codes.list` | `read` | Reads all Codes. Follow the next cursor using after_id. |
| `codes.update` | `factorial.api.codes.update` | `write` | Updates a Code. |
| `comments.create` | `factorial.api.comments.create` | `write` | Creates a Comment. |
| `comments.delete` | `factorial.api.comments.delete` | `destructive` | Deletes a Comment. |
| `comments.get` | `factorial.api.comments.get` | `read` | Reads a single Comment. |
| `comments.list` | `factorial.api.comments.list` | `read` | Reads all Comments. Follow the next cursor using after_id. |
| `comments.update` | `factorial.api.comments.update` | `write` | Updates a Comment. |
| `companyEmployeeScoreScales.get` | `factorial.api.companyEmployeeScoreScales.get` | `read` | Retrieves the predefined scale set for the company and used when scoring the employee inside a review. |
| `companyEmployeeScoreScales.list` | `factorial.api.companyEmployeeScoreScales.list` | `read` | Retrieves the predefined scale set for the company and used when scoring the employee inside a review. Follow the next cursor using after_id. |
| `companyEmployeeScoreScales.set` | `factorial.api.companyEmployeeScoreScales.set` | `destructive` | Set the predefined employee score scale for the company. |
| `companyHolidays.get` | `factorial.api.companyHolidays.get` | `read` | Retrieves company holidays. |
| `companyHolidays.list` | `factorial.api.companyHolidays.list` | `read` | Retrieves company holidays. Follow the next cursor using after_id. |
| `compensations.create` | `factorial.api.compensations.create` | `destructive` | Creates a Compensation. |
| `compensations.delete` | `factorial.api.compensations.delete` | `destructive` | Deletes a Compensation. |
| `compensations.get` | `factorial.api.compensations.get` | `read` | Reads a single Compensation. |
| `compensations.list` | `factorial.api.compensations.list` | `read` | Reads all Compensations. Follow the next cursor using after_id. |
| `compensations.update` | `factorial.api.compensations.update` | `destructive` | Updates a Compensation. |
| `concepts.create` | `factorial.api.concepts.create` | `destructive` | Creates a new custom compensation concept. |
| `concepts.get` | `factorial.api.concepts.get` | `read` | Retrieves compensation concepts (custom and default). |
| `concepts.list` | `factorial.api.concepts.list` | `read` | Retrieves compensation concepts (custom and default). Follow the next cursor using after_id. |
| `concepts.update` | `factorial.api.concepts.update` | `destructive` | Updates an existing concept. For default concepts, only the `enabled` flag may be changed. The unit type can't be changed once the concept is created; send the current one or leave it out. |
| `contacts.create` | `factorial.api.contacts.create` | `destructive` | Creates a Contact. |
| `contacts.get` | `factorial.api.contacts.get` | `read` | Reads a single Contact. |
| `contacts.list` | `factorial.api.contacts.list` | `read` | Reads all Contacts. Follow the next cursor using after_id. |
| `contacts.update` | `factorial.api.contacts.update` | `destructive` | Updates a Contact. Use a company API key for this operation. |
| `contractActivityPeriods.list` | `factorial.api.contractActivityPeriods.list` | `read` | Returns the activity and inactivity periods of a single contract, most recent first. Periods are derived from the contract's approved versions, so they reflect the contract as it stands today. A contract that does not exist, or that the caller is not allowed to see, returns an empty list. |
| `contractChanges.get` | `factorial.api.contractChanges.get` | `read` | This endpoint can be used to retrieve a list of contract changes `employee updates` details. |
| `contractChanges.list` | `factorial.api.contractChanges.list` | `read` | This endpoint can be used to retrieve a list of contract changes `employee updates` details. Follow the next cursor using after_id. |
| `contracts.get` | `factorial.api.contracts.get` | `read` | Reads a single Contract. |
| `contracts.list` | `factorial.api.contracts.list` | `read` | Reads all Contracts. Follow the next cursor using after_id. |
| `contractTemplates.get` | `factorial.api.contractTemplates.get` | `read` | Read Contract Template. |
| `contractTemplates.list` | `factorial.api.contractTemplates.list` | `read` | Read Contract Template. Follow the next cursor using after_id. |
| `contractVersionHistories.get` | `factorial.api.contractVersionHistories.get` | `read` | Reads a single Contract version history. |
| `contractVersionHistories.list` | `factorial.api.contractVersionHistories.list` | `read` | Reads all Contract version histories. Follow the next cursor using after_id. |
| `contractVersionMetaData.list` | `factorial.api.contractVersionMetaData.list` | `read` | Reads all Contract version meta data. Follow the next cursor using after_id. |
| `contractVersions.create` | `factorial.api.contractVersions.create` | `destructive` | Creates a Contract version. |
| `contractVersions.delete` | `factorial.api.contractVersions.delete` | `destructive` | Deletes a Contract version. |
| `contractVersions.get` | `factorial.api.contractVersions.get` | `read` | Reads a single Contract version. |
| `contractVersions.list` | `factorial.api.contractVersions.list` | `read` | Reads all Contract versions. Follow the next cursor using after_id. |
| `contractVersions.update` | `factorial.api.contractVersions.update` | `destructive` | Updates a Contract version. |
| `costCenterMemberships.bulkCreateUpdate` | `factorial.api.costCenterMemberships.bulkCreateUpdate` | `destructive` | ###### **What does it do?** Performs an update of cost center memberships for an employee. The action creates new memberships starting from today, terminating any pre-existing memberships for the employee. This ensures a history of cost center memberships is preserved. ###### **What does the `memberships` array look like?** An array of objects with these properties: - `cost_center_id` - `percentage`: A float between 0 and 1 representing the percentage that the employee is assigned to the cost center. For multiple assignments, the sum of percentages must equal 1.0. For example, for an employee assigned to cost center 1 during 30% of their time and cost center 2 during 70% of their time, the request parameters would look like: `memberships: [{"cost_center_id": 1, "percentage": 0.3} ,{"cost_center_id": 2, "percentage": 0.7}]`. |
| `costCenterMemberships.list` | `factorial.api.costCenterMemberships.list` | `read` | Reads all Cost center memberships. Follow the next cursor using after_id. |
| `costCenters.create` | `factorial.api.costCenters.create` | `write` | Creates a Cost center. |
| `costCenters.delete` | `factorial.api.costCenters.delete` | `destructive` | Deletes a Cost center. |
| `costCenters.edit` | `factorial.api.costCenters.edit` | `write` | Edits a Cost center. |
| `costCenters.get` | `factorial.api.costCenters.get` | `read` | Reads a single Cost center. |
| `costCenters.list` | `factorial.api.costCenters.list` | `read` | Reads all Cost centers. Follow the next cursor using after_id. |
| `credentials.list` | `factorial.api.credentials.list` | `read` | Reads all Credentials. Follow the next cursor using after_id. |
| `customResourcesValues.create` | `factorial.api.customResourcesValues.create` | `destructive` | Creates a Value. |
| `customResourcesValues.get` | `factorial.api.customResourcesValues.get` | `read` | Reads a single Value. |
| `customResourcesValues.list` | `factorial.api.customResourcesValues.list` | `read` | Reads all Values. Follow the next cursor using after_id. |
| `cycles.get` | `factorial.api.cycles.get` | `read` | Retrieves compensation cycles. |
| `cycles.list` | `factorial.api.cycles.list` | `read` | Retrieves compensation cycles. Follow the next cursor using after_id. |
| `dayConfigurations.bulkCud` | `factorial.api.dayConfigurations.bulkCud` | `destructive` | Bulk cuds a Day configuration. |
| `dayConfigurations.get` | `factorial.api.dayConfigurations.get` | `read` | Reads a single Day configuration. |
| `dayConfigurations.list` | `factorial.api.dayConfigurations.list` | `read` | Reads all Day configurations. Follow the next cursor using after_id. |
| `documents.delete` | `factorial.api.documents.delete` | `destructive` | Deletes a Document. |
| `documents.get` | `factorial.api.documents.get` | `read` | Reads a single Document. |
| `documents.list` | `factorial.api.documents.list` | `read` | Reads all Documents. Follow the next cursor using after_id. |
| `documents.moveToTrashBin` | `factorial.api.documents.moveToTrashBin` | `write` | This endpoint moves the documents to the trash bin, after 30 days they will be deleted from the system. |
| `documents.restoreFromTrashBin` | `factorial.api.documents.restoreFromTrashBin` | `write` | This endpoint restores the documents from the trash bin, remember that a document in the trash bin will be deleted from the system after 30 days. |
| `documents.update` | `factorial.api.documents.update` | `destructive` | Updates a Document. |
| `editTimesheetRequests.create` | `factorial.api.editTimesheetRequests.create` | `destructive` | Creates an edit timesheet request by specifying the type of the request and the fields required to create or update the shift. |
| `editTimesheetRequests.delete` | `factorial.api.editTimesheetRequests.delete` | `destructive` | Deletes an edit timesheet. |
| `editTimesheetRequests.get` | `factorial.api.editTimesheetRequests.get` | `read` | Reads a single Edit timesheet request. Follow the next cursor using after_id. |
| `editTimesheetRequests.list` | `factorial.api.editTimesheetRequests.list` | `read` | Reads all Edit timesheet requests. Follow the next cursor using after_id. |
| `editTimesheetRequests.update` | `factorial.api.editTimesheetRequests.update` | `destructive` | Updates an edit timesheet request by specifying the fields required to update the shift. |
| `employees.createWithContract` | `factorial.api.employees.createWithContract` | `destructive` | Create an employee with a contract. |
| `employees.get` | `factorial.api.employees.get` | `read` | Only admins can see all the employees' information, regular users will get a restricted version of the payload as a response based on the permission set by the admin. |
| `employees.invite` | `factorial.api.employees.invite` | `destructive` | Send an email invitation to an unconfirmed employee to join Factorial. |
| `employees.list` | `factorial.api.employees.list` | `read` | Only admins can see all the employees' information, regular users will get a restricted version of the payload as a response based on the permission set by the admin. Follow the next cursor using after_id. |
| `employees.setRegularAccessStartDate` | `factorial.api.employees.setRegularAccessStartDate` | `destructive` | Set regular access start dates an Employee. |
| `employees.terminate` | `factorial.api.employees.terminate` | `destructive` | Terminates an Employee. |
| `employees.unterminate` | `factorial.api.employees.unterminate` | `destructive` | Unterminates an Employee. |
| `employees.update` | `factorial.api.employees.update` | `destructive` | Updates an Employee. |
| `employeesCompensations.create` | `factorial.api.employeesCompensations.create` | `destructive` | Creates an employee compensation (dashboard-created, no source). |
| `employeesCompensations.delete` | `factorial.api.employeesCompensations.delete` | `destructive` | Deletes a dashboard-created employee compensation. |
| `employeesCompensations.get` | `factorial.api.employeesCompensations.get` | `read` | Retrieves employee compensations (result_type=compensation). |
| `employeesCompensations.list` | `factorial.api.employeesCompensations.list` | `read` | Retrieves employee compensations (result_type=compensation). Follow the next cursor using after_id. |
| `employeesCompensations.update` | `factorial.api.employeesCompensations.update` | `destructive` | Updates a dashboard-created employee compensation. |
| `employeeScoreScales.get` | `factorial.api.employeeScoreScales.get` | `read` | Retrieves the predefined employee score scales that can be set for the company to be used when scoring the employee inside a review. |
| `employeeScoreScales.list` | `factorial.api.employeeScoreScales.list` | `read` | Retrieves the predefined employee score scales that can be set for the company to be used when scoring the employee inside a review. Follow the next cursor using after_id. |
| `estimatedTimes.list` | `factorial.api.estimatedTimes.list` | `read` | Get information about estimated data for a given date range and a bunch of employees. Follow the next cursor using after_id. |
| `evaluationForms.get` | `factorial.api.evaluationForms.get` | `read` | Reads a single Evaluation form. |
| `evaluationForms.list` | `factorial.api.evaluationForms.list` | `read` | Reads all Evaluation forms. Follow the next cursor using after_id. |
| `evaluationForms.saveAsTemplate` | `factorial.api.evaluationForms.saveAsTemplate` | `write` | Save an evaluation form as a template. |
| `expensables.bulkSetToPaid` | `factorial.api.expensables.bulkSetToPaid` | `destructive` | Bulk set to paids an Expensable. |
| `expensables.get` | `factorial.api.expensables.get` | `read` | Reads a single Expensable. |
| `expensables.list` | `factorial.api.expensables.list` | `read` | Reads all Expensables. Follow the next cursor using after_id. |
| `expensables.updateReimbursableAmount` | `factorial.api.expensables.updateReimbursableAmount` | `write` | Update the reimbursable amount on an expensable. Only expense-type expensables with reimbursable payment are supported. |
| `expenseRecords.get` | `factorial.api.expenseRecords.get` | `read` | Reads a single Expense record. |
| `expenseRecords.list` | `factorial.api.expenseRecords.list` | `read` | Reads all Expense records. Follow the next cursor using after_id. |
| `expenses.get` | `factorial.api.expenses.get` | `read` | Reads a single Expense. |
| `expenses.list` | `factorial.api.expenses.list` | `read` | Reads all Expenses. Follow the next cursor using after_id. |
| `exportableExpenses.list` | `factorial.api.exportableExpenses.list` | `read` | ###### **What does it do?** This will generate an export of the type **"Project's expenses"**. You will have to pass the start and end date to determine the range for which htis information will be exported; as well as the projects ids to get the information of specifically given projects. ###### **What params does it accept?** - `start_date`: It's mandatory to pass this data, being start date to delimit the range of information exported. - `end_date`: It's mandatory to pass this data, corresponding to an end date for the date range of data to be exported. - `project_ids`: Mandatory data to pass to the export, specifying the projects to be exported from. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. Follow the next cursor using after_id. |
| `familySituations.create` | `factorial.api.familySituations.create` | `destructive` | Create a family situation. Use a company API key for this operation. |
| `familySituations.list` | `factorial.api.familySituations.list` | `read` | Get all family situations. Follow the next cursor using after_id. |
| `familySituations.update` | `factorial.api.familySituations.update` | `destructive` | Update a family situation. |
| `feedbacks.create` | `factorial.api.feedbacks.create` | `destructive` | This endpoint allows to create new feedback entries for candidates. |
| `feedbacks.delete` | `factorial.api.feedbacks.delete` | `destructive` | This endpoint allows to delete a specific feedback entry associated with a candidate's application. |
| `feedbacks.get` | `factorial.api.feedbacks.get` | `read` | This endpoint retrieves all feedbacks associated with a candidate's applications. |
| `feedbacks.list` | `factorial.api.feedbacks.list` | `read` | This endpoint retrieves all feedbacks associated with a candidate's applications. Follow the next cursor using after_id. |
| `feedbacks.update` | `factorial.api.feedbacks.update` | `write` | This endpoint allows to update existing feedback entries associated with candidates' applications. |
| `fields.create` | `factorial.api.fields.create` | `destructive` | Creates a Field. |
| `fields.delete` | `factorial.api.fields.delete` | `destructive` | Deletes a Field. |
| `fields.get` | `factorial.api.fields.get` | `read` | Reads a single Field. |
| `fields.list` | `factorial.api.fields.list` | `read` | Reads all Fields. Follow the next cursor using after_id. |
| `financialDocuments.get` | `factorial.api.financialDocuments.get` | `read` | Fetch one or all financial documents for the company. |
| `financialDocuments.list` | `factorial.api.financialDocuments.list` | `read` | Fetch one or all financial documents for the company. Follow the next cursor using after_id. |
| `financialDocuments.update` | `factorial.api.financialDocuments.update` | `destructive` | Update a purchase financial document with PUT semantics: read the document, modify it, and send the complete resource back — the fields are replaced as sent. Status transitions are accepted and have their real side effects. Fields required on a validated document are only enforced when the document is validated (validated_at present in the payload), not before. |
| `folders.create` | `factorial.api.folders.create` | `destructive` | Create a folder. |
| `folders.get` | `factorial.api.folders.get` | `read` | Get all folders. |
| `folders.list` | `factorial.api.folders.list` | `read` | Get all folders. Follow the next cursor using after_id. |
| `folders.update` | `factorial.api.folders.update` | `write` | Update a folder. |
| `frenchContractTypes.get` | `factorial.api.frenchContractTypes.get` | `read` | Reads a single French contract type. |
| `frenchContractTypes.list` | `factorial.api.frenchContractTypes.list` | `read` | Reads all French contract types. Follow the next cursor using after_id. |
| `frenchLeaveDayCounts.list` | `factorial.api.frenchLeaveDayCounts.list` | `read` | Returns the French day count for each requested leave. Leaves whose details the requester cannot see are omitted rather than rejected, so a partial result is normal. A leave with no computable count is also omitted. The request must be bounded — send either `leave_ids` or both `from` and `to`. Follow the next cursor using after_id. |
| `germanContractTypes.get` | `factorial.api.germanContractTypes.get` | `read` | Reads a single German contract type. |
| `germanContractTypes.list` | `factorial.api.germanContractTypes.list` | `read` | Reads all German contract types. Follow the next cursor using after_id. |
| `germanEmployeeData.create` | `factorial.api.germanEmployeeData.create` | `destructive` | Creates the German-specific payroll data record for an employee. |
| `germanEmployeeData.get` | `factorial.api.germanEmployeeData.get` | `read` | Reads German-specific payroll data records for employees. |
| `germanEmployeeData.list` | `factorial.api.germanEmployeeData.list` | `read` | Reads German-specific payroll data records for employees. Follow the next cursor using after_id. |
| `germanEmployeeData.update` | `factorial.api.germanEmployeeData.update` | `destructive` | Updates the German-specific payroll data record for an employee. |
| `groups.archive` | `factorial.api.groups.archive` | `write` | Archives a group but keeps the data. |
| `groups.create` | `factorial.api.groups.create` | `write` | Creates a Group. |
| `groups.delete` | `factorial.api.groups.delete` | `destructive` | Deletes a Group. |
| `groups.get` | `factorial.api.groups.get` | `read` | > ###### **What does it do?** > These endpoints will allow you to retrieve groups > ###### **What can you do with groups?** > Increase visibility and communication within the company by creating events and announcements. You can create groups for different departments, teams, or projects. > ###### **Who can use it?** > For having this funcionality available, you need to have Communities V2 feature enabled. |
| `groups.list` | `factorial.api.groups.list` | `read` | > ###### **What does it do?** > These endpoints will allow you to retrieve groups > ###### **What can you do with groups?** > Increase visibility and communication within the company by creating events and announcements. You can create groups for different departments, teams, or projects. > ###### **Who can use it?** > For having this funcionality available, you need to have Communities V2 feature enabled. Follow the next cursor using after_id. |
| `groups.update` | `factorial.api.groups.update` | `write` | Updates a Group. |
| `hiringStages.get` | `factorial.api.hiringStages.get` | `read` | Reads a single Hiring stage. |
| `hiringStages.list` | `factorial.api.hiringStages.list` | `read` | Reads all Hiring stages. Follow the next cursor using after_id. |
| `identifiers.create` | `factorial.api.identifiers.create` | `destructive` | Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany. |
| `identifiers.delete` | `factorial.api.identifiers.delete` | `destructive` | Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany. |
| `identifiers.get` | `factorial.api.identifiers.get` | `read` | Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany. |
| `identifiers.list` | `factorial.api.identifiers.list` | `read` | Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany. Follow the next cursor using after_id. |
| `identifiers.update` | `factorial.api.identifiers.update` | `destructive` | Reads Payroll employee identifier codes, current countries supported are Portugal, Italy and Germany. |
| `imputableProjects.get` | `factorial.api.imputableProjects.get` | `read` | Reads a single Imputable project. |
| `imputableProjects.list` | `factorial.api.imputableProjects.list` | `read` | Reads all Imputable projects. Follow the next cursor using after_id. |
| `incidences.get` | `factorial.api.incidences.get` | `read` | Reads a single Incidence. |
| `incidences.list` | `factorial.api.incidences.list` | `read` | Reads all Incidences. Follow the next cursor using after_id. |
| `incidences.update` | `factorial.api.incidences.update` | `destructive` | Updates an Incidence. |
| `installations.create` | `factorial.api.installations.create` | `write` | Creates an Installation. |
| `installationSettings.list` | `factorial.api.installationSettings.list` | `read` | Reads all Installation settings. Follow the next cursor using after_id. |
| `itAssetModels.create` | `factorial.api.itAssetModels.create` | `write` | Creates an It asset model. |
| `itAssetModels.get` | `factorial.api.itAssetModels.get` | `read` | Reads a single It asset model. |
| `itAssetModels.list` | `factorial.api.itAssetModels.list` | `read` | Reads all It asset models. Follow the next cursor using after_id. |
| `itAssetModels.update` | `factorial.api.itAssetModels.update` | `write` | Updates an It asset model. |
| `itAssets.create` | `factorial.api.itAssets.create` | `destructive` | Creates an It asset. |
| `itAssets.delete` | `factorial.api.itAssets.delete` | `destructive` | Deletes an It asset. |
| `itAssets.get` | `factorial.api.itAssets.get` | `read` | Reads a single It asset. |
| `itAssets.list` | `factorial.api.itAssets.list` | `read` | Reads all It assets. Follow the next cursor using after_id. |
| `itAssets.update` | `factorial.api.itAssets.update` | `destructive` | Updates an It asset. |
| `jobPostings.create` | `factorial.api.jobPostings.create` | `destructive` | Create a new job posting. |
| `jobPostings.delete` | `factorial.api.jobPostings.delete` | `destructive` | Delete a job posting. |
| `jobPostings.duplicate` | `factorial.api.jobPostings.duplicate` | `write` | Duplicate an existing job posting. |
| `jobPostings.get` | `factorial.api.jobPostings.get` | `read` | Reads a single Job posting. |
| `jobPostings.list` | `factorial.api.jobPostings.list` | `read` | Reads all Job postings. Follow the next cursor using after_id. |
| `jobPostings.update` | `factorial.api.jobPostings.update` | `destructive` | Update a job posting. |
| `journalEntries.create` | `factorial.api.journalEntries.create` | `destructive` | Creates a Journal entry. |
| `journalEntries.get` | `factorial.api.journalEntries.get` | `read` | Reads a single Journal entry. |
| `journalEntries.list` | `factorial.api.journalEntries.list` | `read` | Reads all Journal entries. Follow the next cursor using after_id. |
| `journalLines.get` | `factorial.api.journalLines.get` | `read` | Reads a single Journal line. |
| `journalLines.list` | `factorial.api.journalLines.list` | `read` | Reads all Journal lines. Follow the next cursor using after_id. |
| `leaves.approve` | `factorial.api.leaves.approve` | `destructive` | Allows authorized users to approve employee time-off requests by approving the corresponding approval flow if it exists. |
| `leaves.approveAll` | `factorial.api.leaves.approveAll` | `destructive` | Allows authorized users to approve employee time-off requests by directly approving the leave. |
| `leaves.bulkDelete` | `factorial.api.leaves.bulkDelete` | `destructive` | Cancels several time-off leaves in one call. All or nothing — if any leave cannot be cancelled, none of them are. |
| `leaves.create` | `factorial.api.leaves.create` | `destructive` | Creates a Leave. |
| `leaves.delete` | `factorial.api.leaves.delete` | `destructive` | Deletes a Leave. |
| `leaves.get` | `factorial.api.leaves.get` | `read` | Reads a single Leave. |
| `leaves.list` | `factorial.api.leaves.list` | `read` | Reads all Leaves. Follow the next cursor using after_id. |
| `leaves.reject` | `factorial.api.leaves.reject` | `write` | Allows authorized users to reject employee time-off requests. |
| `leaves.update` | `factorial.api.leaves.update` | `destructive` | Updates a Leave. |
| `leaveTypes.create` | `factorial.api.leaveTypes.create` | `destructive` | Creates a Leave type. |
| `leaveTypes.get` | `factorial.api.leaveTypes.get` | `read` | Reads a single Leave type. |
| `leaveTypes.list` | `factorial.api.leaveTypes.list` | `read` | Reads all Leave types. Follow the next cursor using after_id. |
| `leaveTypes.update` | `factorial.api.leaveTypes.update` | `destructive` | Updates a Leave type. |
| `ledgerAccountResources.get` | `factorial.api.ledgerAccountResources.get` | `read` | Fetch one or all ledger account resource for the company. |
| `ledgerAccountResources.list` | `factorial.api.ledgerAccountResources.list` | `read` | Fetch one or all ledger account resource for the company. Follow the next cursor using after_id. |
| `ledgerAccountResources.upsert` | `factorial.api.ledgerAccountResources.upsert` | `destructive` | Create or update a ledger account resource. Use a company API key for this operation. |
| `legalEntities.create` | `factorial.api.legalEntities.create` | `write` | Creates a Legal entity. Use a company API key for this operation. |
| `legalEntities.get` | `factorial.api.legalEntities.get` | `read` | Reads a single Legal entity. |
| `legalEntities.list` | `factorial.api.legalEntities.list` | `read` | Reads all Legal entities. Follow the next cursor using after_id. |
| `legalEntityChanges.create` | `factorial.api.legalEntityChanges.create` | `destructive` | Creates a new contract under the target legal entity, plus its first contract version, effective on the given date. The employee's own legal entity follows on that date, when the new version becomes their reference contract version — so the employee still belongs to the previous legal entity until then. The country data of the new version is resolved against the target legal entity's template, so fields that only existed under the previous one are dropped. Requires the legal entity change feature to be enabled for the company. |
| `levels.get` | `factorial.api.levels.get` | `read` | This returns the job catalog levels. |
| `levels.list` | `factorial.api.levels.list` | `read` | This returns the job catalog levels. Follow the next cursor using after_id. |
| `locations.create` | `factorial.api.locations.create` | `write` | Creates a Location. |
| `locations.delete` | `factorial.api.locations.delete` | `destructive` | Deletes a Location. |
| `locations.get` | `factorial.api.locations.get` | `read` | Reads a single Location. |
| `locations.list` | `factorial.api.locations.list` | `read` | Reads all Locations. Follow the next cursor using after_id. |
| `locations.update` | `factorial.api.locations.update` | `write` | Updates a Location. |
| `materializedApprovalsFlows.approveResource` | `factorial.api.materializedApprovalsFlows.approveResource` | `destructive` | Approves the current pending step of an approval flow identified by resource_id and resource_type, without needing to know the materialized_approval_flow_id. |
| `materializedApprovalsFlows.rejectResource` | `factorial.api.materializedApprovalsFlows.rejectResource` | `write` | Rejects the current pending step of an approval flow identified by resource_id and resource_type, without needing to know the materialized_approval_flow_id. |
| `materializedProcesses.create` | `factorial.api.materializedProcesses.create` | `destructive` | Creates a Materialized process. |
| `materializedTemplates.list` | `factorial.api.materializedTemplates.list` | `read` | Reads all Materialized templates. Follow the next cursor using after_id. |
| `memberships.create` | `factorial.api.memberships.create` | `destructive` | Assign an employee to a team, meaning create a membership. For companies with nested teams, two extra semantics apply. Propagation: memberships are inherited upwards, so after adding an employee to a sub-team, inherited membership rows for its ancestor teams are materialized asynchronously — rows you did not create will appear in later reads. Reuse: if the employee already has a membership row on that team (typically an inherited one), no new row is created — the employee becomes a direct member of the team, the `lead` flag is applied when you send one, and the existing row (with its existing id) is returned instead of a new resource. Omitting `lead` leaves a reused row's leadership as it was, so replaying an addition never demotes a current lead; a genuinely new row is created without it. The response is still `201` when an existing row is reused, so compare the returned `id` against what you already hold to tell the two cases apart. |
| `memberships.delete` | `factorial.api.memberships.delete` | `destructive` | Delete the membership to remove the employee from the team. For companies with nested teams what actually gets deleted depends on the kind of row: deleting a direct membership removes it, and the inherited copies it produced in the ancestor teams are cleaned up asynchronously. Deleting an INHERITED membership instead removes the employee's direct membership in EVERY sub-team that row originates from — rows with other ids, in teams you did not name — and the request is rejected altogether if you cannot manage one of those sub-teams. The inherited row you named also disappears asynchronously rather than in the request, so an immediate re-read may still return it; repeating the DELETE is safe rather than an error. A row that no sub-team and no direct membership accounts for any more is deleted on its own, without touching any team's member list. Read that employee's memberships with `with_source_attribution` before deleting to see what is at stake: `direct` indicates which kind of row it is, and `source_team_ids` where the deletion would land. Both are advisory — the read and the delete resolve their answers independently, so re-read after deleting rather than assuming which branch ran. |
| `memberships.get` | `factorial.api.memberships.get` | `read` | Get all memberships. |
| `memberships.list` | `factorial.api.memberships.list` | `read` | Get all memberships. Follow the next cursor using after_id. |
| `memberships.move` | `factorial.api.memberships.move` | `destructive` | Move a membership to a different team in one operation (the employee is removed from the current team and added to the destination). Requires the nested teams feature and permission to manage both teams. Only direct memberships can be moved — moving an inherited row is rejected. |
| `memberships.update` | `factorial.api.memberships.update` | `destructive` | Update the membership to either make the employee a lead of the team or remove them as a lead. For companies with nested teams, promoting an inherited membership (`lead: true`) first converts the employee into a direct member of the team (leads must be direct members), so the row becomes direct as a side effect. Demoting (`lead: false`) only removes the lead flag and keeps the membership. |
| `messages.get` | `factorial.api.messages.get` | `read` | Reads a single Message. |
| `messages.list` | `factorial.api.messages.list` | `read` | Reads all Messages. Follow the next cursor using after_id. |
| `mileages.get` | `factorial.api.mileages.get` | `read` | Reads a single Mileage. |
| `mileages.list` | `factorial.api.mileages.list` | `read` | Reads all Mileages. Follow the next cursor using after_id. |
| `newHires.get` | `factorial.api.newHires.get` | `read` | This endpoint can be used to retrieve a detail of new hire `employee updates`. |
| `newHires.list` | `factorial.api.newHires.list` | `read` | This endpoint can be used to retrieve a detail of new hire `employee updates`. Follow the next cursor using after_id. |
| `nodeAttributes.list` | `factorial.api.nodeAttributes.list` | `read` | Fetch Attributes for a node (Family, Function, role or level) in the Job Catalog Tree. Follow the next cursor using after_id. |
| `openShifts.list` | `factorial.api.openShifts.list` | `read` | Returns the currently open shifts. If `employee_ids` is provided, results are filtered to those employees. If `employee_ids` is omitted, callers holding the SeeAttendancePeriods permission (e.g. admin API keys) receive every open shift in the company; other callers receive only their own open shift. Follow the next cursor using after_id. |
| `options.create` | `factorial.api.options.create` | `write` | Creates an Option. |
| `options.get` | `factorial.api.options.get` | `read` | Reads a single Option. |
| `options.list` | `factorial.api.options.list` | `read` | Reads all Options. Follow the next cursor using after_id. |
| `overlapPeriods.create` | `factorial.api.overlapPeriods.create` | `destructive` | Creates an Overlap period. |
| `overlapPeriods.delete` | `factorial.api.overlapPeriods.delete` | `destructive` | Deletes an Overlap period. |
| `overlapPeriods.get` | `factorial.api.overlapPeriods.get` | `read` | Reads a single Overlap period. |
| `overlapPeriods.list` | `factorial.api.overlapPeriods.list` | `read` | Reads all Overlap periods. Follow the next cursor using after_id. |
| `overlapPeriods.update` | `factorial.api.overlapPeriods.update` | `write` | Updates an Overlap period. |
| `overtimeRequests.approve` | `factorial.api.overtimeRequests.approve` | `destructive` | Approves an Overtime request. |
| `overtimeRequests.create` | `factorial.api.overtimeRequests.create` | `destructive` | Creates an Overtime request. |
| `overtimeRequests.delete` | `factorial.api.overtimeRequests.delete` | `destructive` | Deletes an Overtime request. |
| `overtimeRequests.get` | `factorial.api.overtimeRequests.get` | `read` | Reads a single Overtime request. |
| `overtimeRequests.list` | `factorial.api.overtimeRequests.list` | `read` | Reads all Overtime requests. Follow the next cursor using after_id. |
| `overtimeRequests.reject` | `factorial.api.overtimeRequests.reject` | `destructive` | Rejects an Overtime request. |
| `overtimeRequests.update` | `factorial.api.overtimeRequests.update` | `destructive` | Updates an Overtime request. |
| `payrollResults.bulkCreate` | `factorial.api.payrollResults.bulkCreate` | `destructive` | Imports payroll result amounts for employees of an existing payroll run, for example the figures returned by an external payroll provider. Only Factorial ids are accepted. The import is atomic: the whole request is validated before anything is written, and any error rejects it entirely. A 4xx or 5xx response means nothing was written, so a failed request can be retried as is. The request is rejected when: - it has no results, an employee entry has no items, it carries more than 1,000 amounts, or it repeats an employee or a concept for the same employee - the payroll run, an employee or a payroll concept does not exist in the company - an employee is not part of the payroll run, that is, is not one of the employees Factorial lists in that run. On regular runs the employee's contract must cover the run period, they must not have been terminated more than 60 days before the run starts and, when the run's cycle is limited to a people group, they must belong to it. Off-cycle runs only apply the people group and a 365-day termination window. The error lists these employees in `errors.employee_ids`, so they can be removed and the rest resent. - a concept is a base salary concept or is disabled - an employee entry does not include the company's net_pay concept (find its id with compensations/concepts) - an amount is outside the signed 32-bit integer range Re-posting an (employee, concept) pair replaces its amount and keeps the row id. Pairs not included in the request are left untouched; there is no delete. Split larger payrolls into requests of up to 1,000 amounts, keeping all of an employee's items in the same request. Requires the "Import payroll results" permission. |
| `payrollResults.get` | `factorial.api.payrollResults.get` | `read` | Retrieves payroll result rows (result_type=payroll_result). |
| `payrollResults.list` | `factorial.api.payrollResults.list` | `read` | Retrieves payroll result rows (result_type=payroll_result). Follow the next cursor using after_id. |
| `payrollRunEmployeesCompensations.get` | `factorial.api.payrollRunEmployeesCompensations.get` | `read` | Retrieves payroll-run employee compensation records. |
| `payrollRunEmployeesCompensations.list` | `factorial.api.payrollRunEmployeesCompensations.list` | `read` | Retrieves payroll-run employee compensation records. Follow the next cursor using after_id. |
| `payrollRuns.get` | `factorial.api.payrollRuns.get` | `read` | Retrieves payroll runs. |
| `payrollRuns.list` | `factorial.api.payrollRuns.list` | `read` | Retrieves payroll runs. Follow the next cursor using after_id. |
| `perDiems.get` | `factorial.api.perDiems.get` | `read` | Reads a single Per diem. |
| `perDiems.list` | `factorial.api.perDiems.list` | `read` | Reads all Per diems. Follow the next cursor using after_id. |
| `personalChanges.get` | `factorial.api.personalChanges.get` | `read` | This endpoint can be used to retrieve a list of personal changes `employee updates`. |
| `personalChanges.list` | `factorial.api.personalChanges.list` | `read` | This endpoint can be used to retrieve a list of personal changes `employee updates`. Follow the next cursor using after_id. |
| `plannedBreaks.bulkCreate` | `factorial.api.plannedBreaks.bulkCreate` | `destructive` | Bulk creates a Planned break. |
| `plannedBreaks.get` | `factorial.api.plannedBreaks.get` | `read` | Reads a single Planned break. |
| `plannedBreaks.list` | `factorial.api.plannedBreaks.list` | `read` | Reads all Planned breaks. Follow the next cursor using after_id. |
| `plannedRecords.bulkCreate` | `factorial.api.plannedRecords.bulkCreate` | `write` | Bulk creates a Planned record. Use a company API key for this operation. |
| `plannedRecords.delete` | `factorial.api.plannedRecords.delete` | `destructive` | Deletes a Planned record. Use a company API key for this operation. |
| `plannedRecords.get` | `factorial.api.plannedRecords.get` | `read` | Reads a single Planned record. Use a company API key for this operation. |
| `plannedRecords.list` | `factorial.api.plannedRecords.list` | `read` | Reads all Planned records. Follow the next cursor using after_id. Use a company API key for this operation. |
| `plannedRecords.update` | `factorial.api.plannedRecords.update` | `write` | Updates a Planned record. Use a company API key for this operation. |
| `planningVersions.bulkCreate` | `factorial.api.planningVersions.bulkCreate` | `destructive` | Bulk creates a Planning version. |
| `planningVersions.create` | `factorial.api.planningVersions.create` | `destructive` | Creates a Planning version. |
| `planningVersions.delete` | `factorial.api.planningVersions.delete` | `destructive` | Deletes a Planning version. |
| `planningVersions.list` | `factorial.api.planningVersions.list` | `read` | Reads all Planning versions. Follow the next cursor using after_id. |
| `planningVersions.update` | `factorial.api.planningVersions.update` | `destructive` | Updates a Planning version. |
| `poFieldValues.get` | `factorial.api.poFieldValues.get` | `read` | Fetch field values for a purchase order. |
| `poFieldValues.list` | `factorial.api.poFieldValues.list` | `read` | Fetch field values for a purchase order. Follow the next cursor using after_id. |
| `policies.create` | `factorial.api.policies.create` | `destructive` | Creates a Policy. |
| `policies.delete` | `factorial.api.policies.delete` | `destructive` | Deletes a Policy. |
| `policies.get` | `factorial.api.policies.get` | `read` | Reads a single Policy. |
| `policies.list` | `factorial.api.policies.list` | `read` | Reads all Policies. Follow the next cursor using after_id. |
| `policies.update` | `factorial.api.policies.update` | `destructive` | Updates a Policy. |
| `policyAssignments.create` | `factorial.api.policyAssignments.create` | `destructive` | Create a Time off Policy Assignment. |
| `policyAssignments.delete` | `factorial.api.policyAssignments.delete` | `destructive` | Delete a Time off Policy Assignment. |
| `policyAssignments.get` | `factorial.api.policyAssignments.get` | `read` | Read Time off Policy Assignments. |
| `policyAssignments.list` | `factorial.api.policyAssignments.list` | `read` | Read Time off Policy Assignments. Follow the next cursor using after_id. |
| `policyAssignments.update` | `factorial.api.policyAssignments.update` | `write` | Update a Time off Policy Assignment. |
| `policyPeriods.changeStatus` | `factorial.api.policyPeriods.changeStatus` | `destructive` | Change statuses a Policy period. |
| `policyTimelines.list` | `factorial.api.policyTimelines.list` | `read` | Reads all Policy timelines. Follow the next cursor using after_id. |
| `poLineItems.get` | `factorial.api.poLineItems.get` | `read` | Fetch line items for a purchase order. |
| `poLineItems.list` | `factorial.api.poLineItems.list` | `read` | Fetch line items for a purchase order. Follow the next cursor using after_id. |
| `portugueseContractTypes.get` | `factorial.api.portugueseContractTypes.get` | `read` | Reads a single Portuguese contract type. |
| `portugueseContractTypes.list` | `factorial.api.portugueseContractTypes.list` | `read` | Reads all Portuguese contract types. Follow the next cursor using after_id. |
| `posts.create` | `factorial.api.posts.create` | `destructive` | Creates a Post. |
| `posts.delete` | `factorial.api.posts.delete` | `destructive` | Deletes a Post. |
| `posts.get` | `factorial.api.posts.get` | `read` | ###### **What does it do?** These endpoints allow you to retrieve posts of a community ###### **What can you do with groups?** Increase visibility and communication within the company by creating interaction and community within your company. ###### **Who can use it?** For having this funcionality available, you need to have Communities V2 feature available. |
| `posts.list` | `factorial.api.posts.list` | `read` | ###### **What does it do?** These endpoints allow you to retrieve posts of a community ###### **What can you do with groups?** Increase visibility and communication within the company by creating interaction and community within your company. ###### **Who can use it?** For having this funcionality available, you need to have Communities V2 feature available. Follow the next cursor using after_id. |
| `posts.update` | `factorial.api.posts.update` | `write` | Updates a Post. |
| `poTemplateFieldDefinitions.get` | `factorial.api.poTemplateFieldDefinitions.get` | `read` | Fetch the field definitions of a PO template version. Together these describe the schema a purchase order created against that version must comply with: which fields exist, their keys, types, whether they are required, and the allowed values for select fields. Filter by po_template_version_ids to introspect the schema of a specific version (active or historical). |
| `poTemplateFieldDefinitions.list` | `factorial.api.poTemplateFieldDefinitions.list` | `read` | Fetch the field definitions of a PO template version. Together these describe the schema a purchase order created against that version must comply with: which fields exist, their keys, types, whether they are required, and the allowed values for select fields. Filter by po_template_version_ids to introspect the schema of a specific version (active or historical). Follow the next cursor using after_id. |
| `poTemplates.get` | `factorial.api.poTemplates.get` | `read` | Fetch one or all PO templates for the company. |
| `poTemplates.list` | `factorial.api.poTemplates.list` | `read` | Fetch one or all PO templates for the company. Follow the next cursor using after_id. |
| `poTemplateVersions.get` | `factorial.api.poTemplateVersions.get` | `read` | Fetch PO template versions for the company. A version is the immutable snapshot of a template's schema: it owns the field definitions a purchase order created against it must comply with. To introspect the schema an integrator will write POs against, request the active version (status=active) and read its field definitions. To update a purchase order created with an older template, request the specific historical version by id (purchase_order.po_template_version_id) so the correct schema is used. |
| `poTemplateVersions.list` | `factorial.api.poTemplateVersions.list` | `read` | Fetch PO template versions for the company. A version is the immutable snapshot of a template's schema: it owns the field definitions a purchase order created against it must comply with. To introspect the schema an integrator will write POs against, request the active version (status=active) and read its field definitions. To update a purchase order created with an older template, request the specific historical version by id (purchase_order.po_template_version_id) so the correct schema is used. Follow the next cursor using after_id. |
| `processes.get` | `factorial.api.processes.get` | `read` | Reads a single Process. |
| `processes.list` | `factorial.api.processes.list` | `read` | Reads all Processes. Follow the next cursor using after_id. |
| `projects.activate` | `factorial.api.projects.activate` | `write` | ###### **What does it do?** This endpoint can be used to set a project as `Active`. ###### **What body params do you need?** - `id`: mandatory. The id of the project aimed to be activated. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the project. |
| `projects.changeAssignment` | `factorial.api.projects.changeAssignment` | `destructive` | ###### **What does it do?** **DEPRECATED**; this endpoint will be removed soon. This changes assignment type to a project. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of assign employees. |
| `projects.changeStatus` | `factorial.api.projects.changeStatus` | `write` | ###### **What does it do?** This update the project status. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with owner permission. |
| `projects.close` | `factorial.api.projects.close` | `write` | ###### **What does it do?** This endpoint can be used to set a project as `Closed`. ###### **What body params do you need?** - `id`: mandatory. The id of the project aimed to be closed. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the project. |
| `projects.create` | `factorial.api.projects.create` | `destructive` | ###### **What does it do?** This creates a new project. By default, the project will be created with the status `active`. ###### **What body params do you need?** - `name`: is mandatory to pass a name of the project. - `code`: optional unique code for the project to be identifiable and searchable. - `start_date`: optional start date for the project. If given must be in iso-8601 format (YYYY-MM-DD). - `due_date`: optional due date for the project. If given must be in iso-8601 format (YYYY-MM-DD). - `status`: a project can have the status `active` or `closed`. By default, the project will be created with the status `active`. - `employees_assignment`: optional param to define the kind of assignation the project has. Its possible values are: [`manual`, `company`]. A project can have `manual` assignation or can be defined to be assigned to the whole `company`. Defaults to `manual`. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of create projects. |
| `projects.get` | `factorial.api.projects.get` | `read` | ###### **What does it do?** This reads the data of projects, and retrieves the information based on the permissions: - If the user has the `team_leader` permission, he will only be able to read the projects that he is the team leader. - If the user has the `reportees` permission, he will only be able to read the projects that he is the team leader or the projects that he is a team member. - If the user has `everyone` permission, he will be able to read all projects. - If the user has the `owned` permission, he will only be able to read the projects that he is the assigned. ###### **Is it related to other entities?** A project is always related to a company, so you can use the query params to list only the projects that are related to a specific company. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. |
| `projects.list` | `factorial.api.projects.list` | `read` | ###### **What does it do?** This reads the data of projects, and retrieves the information based on the permissions: - If the user has the `team_leader` permission, he will only be able to read the projects that he is the team leader. - If the user has the `reportees` permission, he will only be able to read the projects that he is the team leader or the projects that he is a team member. - If the user has `everyone` permission, he will be able to read all projects. - If the user has the `owned` permission, he will only be able to read the projects that he is the assigned. ###### **Is it related to other entities?** A project is always related to a company, so you can use the query params to list only the projects that are related to a specific company. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. Follow the next cursor using after_id. |
| `projects.softDelete` | `factorial.api.projects.softDelete` | `destructive` | ###### **What does it do?** This soft deletes a project. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of delete projects. |
| `projects.update` | `factorial.api.projects.update` | `write` | ###### **What does it do?** This updates a project with the given params. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the project. |
| `projectTasks.bulkDestroy` | `factorial.api.projectTasks.bulkDestroy` | `destructive` | ###### **What does it do?** This will delete the project tasks with the ids passed as an argument. ###### **What params does it accept?** - `ids`: Project task ids ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. |
| `projectTasks.bulkDuplicate` | `factorial.api.projectTasks.bulkDuplicate` | `write` | ###### **What does it do?** This will create new project tasks with the same attributes as the project task ids passed as an argument. ###### **What params does it accept?** - `ids`: Project task ids ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. |
| `projectTasks.get` | `factorial.api.projectTasks.get` | `read` | ###### **What does it do?** This reads the data of projects tasks, and retrieves the information based on permissions: - If the user can see all company projects for everybody, the endpoint will return a list with the tasks from the related projects. - If the user can create projects for everybody, the endpoint will return a list with the tasks from the related projects. - If the user has any role (editor or owner) on the project, the endpoint will return a list with the tasks from the related projects where the user has that role. - If those conditions are not matched, the endpoint will return an empty list. ###### **What params does it accept?** - `ids`: retrieve only the projects tasks that matches the ids passed in the request. - `project_ids`: retrieve only the projects tasks from the projects that matched the ids passed in the request. - `subproject_ids`: retrieve only the projects tasks from the subprojects that matched the ids passed in the request. - `completed`: boolean - retrieve only the projects tasks with the status completed. - `overdue`: boolean - retrieve only the projects tasks that are overdue. - `search`: retrieve only the projects tasks that their name match with the content passed as argument. - `due_status`: retrieve only the project tasks that their due status match with the content passed as argument. - `client_ids`: retrieve only the projects tasks from the clients that matched the ids passed in the request. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. |
| `projectTasks.list` | `factorial.api.projectTasks.list` | `read` | ###### **What does it do?** This reads the data of projects tasks, and retrieves the information based on permissions: - If the user can see all company projects for everybody, the endpoint will return a list with the tasks from the related projects. - If the user can create projects for everybody, the endpoint will return a list with the tasks from the related projects. - If the user has any role (editor or owner) on the project, the endpoint will return a list with the tasks from the related projects where the user has that role. - If those conditions are not matched, the endpoint will return an empty list. ###### **What params does it accept?** - `ids`: retrieve only the projects tasks that matches the ids passed in the request. - `project_ids`: retrieve only the projects tasks from the projects that matched the ids passed in the request. - `subproject_ids`: retrieve only the projects tasks from the subprojects that matched the ids passed in the request. - `completed`: boolean - retrieve only the projects tasks with the status completed. - `overdue`: boolean - retrieve only the projects tasks that are overdue. - `search`: retrieve only the projects tasks that their name match with the content passed as argument. - `due_status`: retrieve only the project tasks that their due status match with the content passed as argument. - `client_ids`: retrieve only the projects tasks from the clients that matched the ids passed in the request. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission of read projects. Follow the next cursor using after_id. |
| `projectWorkers.bulkAssign` | `factorial.api.projectWorkers.bulkAssign` | `destructive` | ###### **What does it do?** This method is used to specify a set of employees that should be assigned as a result of the execution. All the employees in the list will be assigned and all others will be unassigned. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the given project. |
| `projectWorkers.bulkCreate` | `factorial.api.projectWorkers.bulkCreate` | `destructive` | Bulk creates a Project worker. |
| `projectWorkers.create` | `factorial.api.projectWorkers.create` | `destructive` | ###### **What does it do?** This creates a new project worker. By default, the project worker will be created with the status `assigned`. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with a role in the given project. |
| `projectWorkers.get` | `factorial.api.projectWorkers.get` | `read` | ###### **What does it do?** This endpoint reads and retrieves a list of project workers. You can utilize URL parameters to filter the results. ###### **Is it related to other entities?** A project_worker is always related to a project and a employee. Only a `project worker` is able to add time to a project using the `time_record` entity. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to read project workers. |
| `projectWorkers.list` | `factorial.api.projectWorkers.list` | `read` | ###### **What does it do?** This endpoint reads and retrieves a list of project workers. You can utilize URL parameters to filter the results. ###### **Is it related to other entities?** A project_worker is always related to a project and a employee. Only a `project worker` is able to add time to a project using the `time_record` entity. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to read project workers. Follow the next cursor using after_id. |
| `projectWorkers.unassign` | `factorial.api.projectWorkers.unassign` | `write` | Unassigns a Project worker. |
| `purchaseOrders.create` | `factorial.api.purchaseOrders.create` | `destructive` | Create a standalone purchase order (e.g. pushed by an ERP integrator), not linked to any purchase request. The purchase order is pinned to the company's ACTIVE purchase order template version; template fields are addressed by their stable field_key and validated against that version: unknown field keys, missing required fields and reference values that do not resolve in the company are all rejected with a field-keyed 422. A vendor_id or legal_entity_id that does not exist or is not visible to the credential is rejected earlier by the platform resource check (400). |
| `purchaseOrders.get` | `factorial.api.purchaseOrders.get` | `read` | Fetch one or all purchase orders for the company. |
| `purchaseOrders.list` | `factorial.api.purchaseOrders.list` | `read` | Fetch one or all purchase orders for the company. Follow the next cursor using after_id. |
| `purchaseOrders.update` | `factorial.api.purchaseOrders.update` | `destructive` | Update a purchase order with PUT semantics: read the purchase order, modify it, and send the complete resource back. Template fields are addressed by their stable field_key and validated against the template version the purchase order was created with. Line items are addressed by id. Omission semantics: `status`, `date` and `deadline` omitted or null keep their current value; `header_field_values_by_key` and `line_items_by_key` omitted keep the current values, while an empty array `[]` deletes them all (full replace). Within a sent block, what you send is what remains. Errors: validation problems are a 422 with `{"errors": { : [messages]}}` (unknown/computed/predefined keys, missing required fields, unresolvable reference values, foreign line-item ids, mixing by_key and legacy addressing). A vendor_id or legal_entity_id that does not exist or is not visible to the credential is rejected by the platform resource check with a 400 (`{"errors": [{"error": ...}]}`). Lifecycle conflicts are a 409: purchase orders in `closed` or `processing` (still being generated — retry later) status cannot be updated. `processing` is not accepted as a new status (422). Purchase orders without a template only accept data edits while in `draft` status (409 afterwards). |
| `purchaseRequests.get` | `factorial.api.purchaseRequests.get` | `read` | Fetch one or all purchase requests for the company. |
| `purchaseRequests.list` | `factorial.api.purchaseRequests.list` | `read` | Fetch one or all purchase requests for the company. Follow the next cursor using after_id. |
| `questions.create` | `factorial.api.questions.create` | `write` | Creates a Question. |
| `questions.delete` | `factorial.api.questions.delete` | `destructive` | Deletes a Question. |
| `questions.get` | `factorial.api.questions.get` | `read` | Reads a single Question. |
| `questions.list` | `factorial.api.questions.list` | `read` | Reads all Questions. Follow the next cursor using after_id. |
| `questions.update` | `factorial.api.questions.update` | `write` | Updates a Question. |
| `rates.get` | `factorial.api.rates.get` | `read` | Read rates. |
| `rates.list` | `factorial.api.rates.list` | `read` | Read rates. Follow the next cursor using after_id. |
| `referenceContracts.list` | `factorial.api.referenceContracts.list` | `read` | Reads all Reference Contracts. The reference contract is the contract that applies today. If no contract applies today, we will return the nearest upcoming contract. If there are no upcoming contracts, we will provide the most recent past contract. Follow the next cursor using after_id. |
| `rejectionReasons.get` | `factorial.api.rejectionReasons.get` | `read` | Reads a single Rejection reason. |
| `rejectionReasons.list` | `factorial.api.rejectionReasons.list` | `read` | Reads all Rejection reasons. Follow the next cursor using after_id. |
| `resourceFields.create` | `factorial.api.resourceFields.create` | `write` | Creates an schema custom field. |
| `resourceFields.get` | `factorial.api.resourceFields.get` | `read` | Reads schema custom fields. |
| `resourceFields.list` | `factorial.api.resourceFields.list` | `read` | Reads schema custom fields. Follow the next cursor using after_id. |
| `resources.get` | `factorial.api.resources.get` | `read` | Reads a single Resource. Use a company API key for this operation. |
| `resources.list` | `factorial.api.resources.list` | `read` | Reads all Resources. Follow the next cursor using after_id. Use a company API key for this operation. |
| `reviewEvaluationAnswers.list` | `factorial.api.reviewEvaluationAnswers.list` | `read` | Retrieves the questions and answers of review evaluations. Follow the next cursor using after_id. |
| `reviewEvaluations.get` | `factorial.api.reviewEvaluations.get` | `read` | Retrieves the pending and published review evaluations. The evaluations are created based on the participants and the review types when the review process is started. For example, if the defined review types are "self-review" and "manager review," two evaluations will be created for each participant when the review process starts. One will be for the self-review, where the participant is both the target and the reviewer. The other will be for the manager review, where the participant is the target, and the manager is the reviewer. |
| `reviewEvaluations.list` | `factorial.api.reviewEvaluations.list` | `read` | Retrieves the pending and published review evaluations. The evaluations are created based on the participants and the review types when the review process is started. For example, if the defined review types are "self-review" and "manager review," two evaluations will be created for each participant when the review process starts. One will be for the self-review, where the participant is both the target and the reviewer. The other will be for the manager review, where the participant is the target, and the manager is the reviewer. Follow the next cursor using after_id. |
| `reviewEvaluations.replaceReviewer` | `factorial.api.reviewEvaluations.replaceReviewer` | `write` | Define a new reviewer for the evaluation that will only be able to leave feedback about the employee. This can only be done if the process is active, the evaluation is not published and the evaluation type is not "self". |
| `reviewEvaluationScores.get` | `factorial.api.reviewEvaluationScores.get` | `read` | Retrieves the published evaluation scores of performance reviews. |
| `reviewEvaluationScores.list` | `factorial.api.reviewEvaluationScores.list` | `read` | Retrieves the published evaluation scores of performance reviews. Follow the next cursor using after_id. |
| `reviewOwners.bulkCreate` | `factorial.api.reviewOwners.bulkCreate` | `write` | Add multiple owners to a review process. |
| `reviewOwners.delete` | `factorial.api.reviewOwners.delete` | `destructive` | Remove an owner from a review process. The review process must have at least one owner. |
| `reviewOwners.list` | `factorial.api.reviewOwners.list` | `read` | Retrieves the review owners of review processes (each process has at least one owner). The owners can edit the review process and access its results. Follow the next cursor using after_id. |
| `reviewProcessCustomTemplates.get` | `factorial.api.reviewProcessCustomTemplates.get` | `read` | Retrieves the templates for the company. Use a company API key for this operation. |
| `reviewProcessCustomTemplates.list` | `factorial.api.reviewProcessCustomTemplates.list` | `read` | Retrieves the templates for the company. Follow the next cursor using after_id. Use a company API key for this operation. |
| `reviewProcesses.create` | `factorial.api.reviewProcesses.create` | `destructive` | Create a new review process. |
| `reviewProcesses.createFromTemplate` | `factorial.api.reviewProcesses.createFromTemplate` | `write` | Create a new review process from a template. Use a company API key for this operation. |
| `reviewProcesses.delete` | `factorial.api.reviewProcesses.delete` | `destructive` | Delete an existing review process. |
| `reviewProcesses.duplicate` | `factorial.api.reviewProcesses.duplicate` | `write` | Duplicate an existing review process. |
| `reviewProcesses.get` | `factorial.api.reviewProcesses.get` | `read` | Reads a single Review process. |
| `reviewProcesses.list` | `factorial.api.reviewProcesses.list` | `read` | Reads all Review processes. Follow the next cursor using after_id. |
| `reviewProcesses.remindInBulk` | `factorial.api.reviewProcesses.remindInBulk` | `destructive` | Send bulk reminders to the reviewers that haven't answered their evaluations in a review process. |
| `reviewProcesses.removeSchedule` | `factorial.api.reviewProcesses.removeSchedule` | `destructive` | Removes the schedule job for a review process. This is only allowed if the process is scheduled. |
| `reviewProcesses.reopen` | `factorial.api.reviewProcesses.reopen` | `write` | Reopen a finished review process. |
| `reviewProcesses.schedule` | `factorial.api.reviewProcesses.schedule` | `destructive` | Schedule a review process to start at a given date. This is only allowed if the process is in draft. |
| `reviewProcesses.start` | `factorial.api.reviewProcesses.start` | `write` | Start a review process. This is only allowed if the process is in draft or scheduled. |
| `reviewProcesses.stop` | `factorial.api.reviewProcesses.stop` | `write` | Stop a review process. |
| `reviewProcesses.toggleArchive` | `factorial.api.reviewProcesses.toggleArchive` | `write` | Archive or unarchive a review process. |
| `reviewProcesses.updateAgreementsConfiguration` | `factorial.api.reviewProcesses.updateAgreementsConfiguration` | `write` | Enable or disable action plans in a review process. |
| `reviewProcesses.updateBasicInfo` | `factorial.api.reviewProcesses.updateBasicInfo` | `write` | Update the basic information of an existing review process. |
| `reviewProcesses.updateCompetenciesAssessmentsConfiguration` | `factorial.api.reviewProcesses.updateCompetenciesAssessmentsConfiguration` | `write` | Allows to assess employees based on their assigned competencies through both manager and self-reviews. |
| `reviewProcesses.updateDeadline` | `factorial.api.reviewProcesses.updateDeadline` | `write` | Update the deadline of a review process. |
| `reviewProcesses.updateEmployeeScoreConfiguration` | `factorial.api.reviewProcesses.updateEmployeeScoreConfiguration` | `destructive` | Includes or not one question at the end of the review to rate participants' performance. |
| `reviewProcesses.updateReviewerStrategies` | `factorial.api.reviewProcesses.updateReviewerStrategies` | `write` | Update the review types of a review process. This is only allowed while the process is in draft. |
| `reviewProcesses.updateSchedule` | `factorial.api.reviewProcesses.updateSchedule` | `destructive` | Update the starting date of a scheduled review process. This is only allowed if the process is scheduled. |
| `reviewProcesses.updateTargetStrategy` | `factorial.api.reviewProcesses.updateTargetStrategy` | `destructive` | Update the criteria for calculating the participants of a review process. This is only allowed while the process is in draft. |
| `reviewProcessEstimatedTargets.list` | `factorial.api.reviewProcessEstimatedTargets.list` | `read` | Retrieve review process estimated target before the review process is launched. Follow the next cursor using after_id. |
| `reviewProcessTargets.addPeers` | `factorial.api.reviewProcessTargets.addPeers` | `write` | Assign peers to evaluate a specific participant. |
| `reviewProcessTargets.bulkCreate` | `factorial.api.reviewProcessTargets.bulkCreate` | `write` | Add multiple participants to the active review process and create the evaluations for them. |
| `reviewProcessTargets.delete` | `factorial.api.reviewProcessTargets.delete` | `destructive` | Delete a participant from the active review process. This will also remove all previously submitted evaluations about the participant. |
| `reviewProcessTargets.get` | `factorial.api.reviewProcessTargets.get` | `read` | Retrieves the participants of active review processes. |
| `reviewProcessTargets.list` | `factorial.api.reviewProcessTargets.list` | `read` | Retrieves the participants of active review processes. Follow the next cursor using after_id. |
| `reviewProcessTargets.removePeerEvaluations` | `factorial.api.reviewProcessTargets.removePeerEvaluations` | `destructive` | Remove peers and their evaluations from a specific participant. |
| `reviewQuestionnaireByStrategies.get` | `factorial.api.reviewQuestionnaireByStrategies.get` | `read` | Retrieves the questionnaires by reviewer strategy for review processes. |
| `reviewQuestionnaireByStrategies.list` | `factorial.api.reviewQuestionnaireByStrategies.list` | `read` | Retrieves the questionnaires by reviewer strategy for review processes. Follow the next cursor using after_id. |
| `reviewQuestionnaireByStrategies.updateDefaultRatingScale` | `factorial.api.reviewQuestionnaireByStrategies.updateDefaultRatingScale` | `destructive` | Update the scoring range used in rating questions for all reviewer strategies. |
| `reviewQuestionnaireByStrategies.updateQuestionnaireForStrategy` | `factorial.api.reviewQuestionnaireByStrategies.updateQuestionnaireForStrategy` | `destructive` | Update the review process questionnaire for a specific reviewer strategy (review type). It can be used to add, edit or delete questions from a draft review process. |
| `reviews.bulkCreate` | `factorial.api.reviews.bulkCreate` | `destructive` | Bulk creates a Review. |
| `reviews.bulkDestroy` | `factorial.api.reviews.bulkDestroy` | `destructive` | Bulk destroys a Review. |
| `reviews.list` | `factorial.api.reviews.list` | `read` | Reads all Reviews. Follow the next cursor using after_id. |
| `reviewVisibilitySettings.list` | `factorial.api.reviewVisibilitySettings.list` | `read` | Retrieves the visibility settings of review processes. Follow the next cursor using after_id. |
| `reviewVisibilitySettings.update` | `factorial.api.reviewVisibilitySettings.update` | `destructive` | Modifiy the visibility settings of the review process. |
| `roles.get` | `factorial.api.roles.get` | `read` | Reads a single Role. |
| `roles.list` | `factorial.api.roles.list` | `read` | Reads all Roles. Follow the next cursor using after_id. |
| `schedules.create` | `factorial.api.schedules.create` | `destructive` | Creates a Schedule. |
| `schedules.get` | `factorial.api.schedules.get` | `read` | Reads a single Schedule. |
| `schedules.list` | `factorial.api.schedules.list` | `read` | Reads all Schedules. Follow the next cursor using after_id. |
| `schedules.toggleArchive` | `factorial.api.schedules.toggleArchive` | `destructive` | Toggle archives a Schedule. |
| `schedules.update` | `factorial.api.schedules.update` | `destructive` | Updates a Schedule. |
| `schemas.create` | `factorial.api.schemas.create` | `destructive` | Creates a Schema. |
| `schemas.get` | `factorial.api.schemas.get` | `read` | Reads a single Schema. |
| `schemas.list` | `factorial.api.schemas.list` | `read` | Reads all Schemas. Follow the next cursor using after_id. |
| `sessionAccessMemberships.bulkCreate` | `factorial.api.sessionAccessMemberships.bulkCreate` | `destructive` | Bulk creates a Session access membership. |
| `sessionAccessMemberships.bulkDestroy` | `factorial.api.sessionAccessMemberships.bulkDestroy` | `destructive` | Bulk destroys a Session access membership. |
| `sessionAccessMemberships.get` | `factorial.api.sessionAccessMemberships.get` | `read` | Reads a single Session access membership. |
| `sessionAccessMemberships.list` | `factorial.api.sessionAccessMemberships.list` | `read` | Reads all Session access memberships. Follow the next cursor using after_id. |
| `sessionAttendances.bulkUpdate` | `factorial.api.sessionAttendances.bulkUpdate` | `write` | Updates the status or completed duration of multiple session attendances. When status is set to completed, completed_duration is automatically set to session duration. When only completed_duration is provided, attendances must already be in completed status. |
| `sessionAttendances.get` | `factorial.api.sessionAttendances.get` | `read` | Reads a single Session attendance. |
| `sessionAttendances.list` | `factorial.api.sessionAttendances.list` | `read` | Reads all Session attendances. Follow the next cursor using after_id. |
| `sessions.create` | `factorial.api.sessions.create` | `destructive` | Create a new training session, do not forget to make it child from a training class if you want it to be displayed in the frontend application. |
| `sessions.delete` | `factorial.api.sessions.delete` | `destructive` | Deletes a Session. |
| `sessions.get` | `factorial.api.sessions.get` | `read` | Reads a single Session. |
| `sessions.list` | `factorial.api.sessions.list` | `read` | Reads all Sessions. Follow the next cursor using after_id. |
| `sessions.update` | `factorial.api.sessions.update` | `destructive` | Update fields from a training session. |
| `shiftManagementShifts.bulkCreate` | `factorial.api.shiftManagementShifts.bulkCreate` | `destructive` | Bulk creates a Shift. |
| `shiftManagementShifts.bulkDelete` | `factorial.api.shiftManagementShifts.bulkDelete` | `destructive` | Bulk deletes a Shift. |
| `shiftManagementShifts.create` | `factorial.api.shiftManagementShifts.create` | `destructive` | Creates a Shift. |
| `shiftManagementShifts.delete` | `factorial.api.shiftManagementShifts.delete` | `destructive` | Deletes a Shift. |
| `shiftManagementShifts.get` | `factorial.api.shiftManagementShifts.get` | `read` | Reads a single Shift. |
| `shiftManagementShifts.list` | `factorial.api.shiftManagementShifts.list` | `read` | Reads all Shifts. Follow the next cursor using after_id. |
| `shifts.autofill` | `factorial.api.shifts.autofill` | `destructive` | Autofills a Shift. |
| `shifts.breakEnd` | `factorial.api.shifts.breakEnd` | `destructive` | Given that attendance breaks are enabled, this endpoint ends a break in an open shift. |
| `shifts.breakStart` | `factorial.api.shifts.breakStart` | `destructive` | Given that attendance breaks are enabled, this endpoint starts a break in an open shift. |
| `shifts.clockIn` | `factorial.api.shifts.clockIn` | `destructive` | Records the start of a shift by setting the current time as the clock-in. The shift remains open and will not have a clock-out time until explicitly updated. If you need to clock out directly, consider using or subscribing to the clock-out endpoint. |
| `shifts.clockOut` | `factorial.api.shifts.clockOut` | `destructive` | Completes an open shift by setting the current time as the clock-out. This action only applies to shifts that were previously started using clock_in. If you need to clock in directly, consider using or subscribing to the clock-in endpoint. |
| `shifts.create` | `factorial.api.shifts.create` | `destructive` | Creates a complete shift by specifying both the clock-in and clock-out times. If you need to clock in directly, consider using or subscribing to the clock-in endpoint. |
| `shifts.delete` | `factorial.api.shifts.delete` | `destructive` | Deletes a Shift. |
| `shifts.get` | `factorial.api.shifts.get` | `read` | Reads a single Shift. |
| `shifts.list` | `factorial.api.shifts.list` | `read` | Reads all Shifts. Follow the next cursor using after_id. |
| `shifts.toggleClock` | `factorial.api.shifts.toggleClock` | `destructive` | Use this endpoint to toggle shift (it will clock in or out). |
| `shifts.update` | `factorial.api.shifts.update` | `write` | Updates a Shift. |
| `spanishContractTypes.create` | `factorial.api.spanishContractTypes.create` | `write` | Creates a Spanish contract type. |
| `spanishContractTypes.get` | `factorial.api.spanishContractTypes.get` | `read` | Reads a single Spanish contract type. |
| `spanishContractTypes.list` | `factorial.api.spanishContractTypes.list` | `read` | Reads all Spanish contract types. Follow the next cursor using after_id. |
| `spanishEducationLevels.create` | `factorial.api.spanishEducationLevels.create` | `write` | Creates a Spanish education level. |
| `spanishEducationLevels.get` | `factorial.api.spanishEducationLevels.get` | `read` | Reads a single Spanish education level. |
| `spanishEducationLevels.list` | `factorial.api.spanishEducationLevels.list` | `read` | Reads all Spanish education levels. Follow the next cursor using after_id. |
| `spanishProfessionalCategories.create` | `factorial.api.spanishProfessionalCategories.create` | `write` | Creates a Spanish professional category. |
| `spanishProfessionalCategories.get` | `factorial.api.spanishProfessionalCategories.get` | `read` | Reads a single Spanish professional category. |
| `spanishProfessionalCategories.list` | `factorial.api.spanishProfessionalCategories.list` | `read` | Reads all Spanish professional categories. Follow the next cursor using after_id. |
| `spanishWorkingDayTypes.create` | `factorial.api.spanishWorkingDayTypes.create` | `write` | Creates a Spanish working day type. |
| `spanishWorkingDayTypes.get` | `factorial.api.spanishWorkingDayTypes.get` | `read` | Reads a single Spanish working day type. |
| `spanishWorkingDayTypes.list` | `factorial.api.spanishWorkingDayTypes.list` | `read` | Reads all Spanish working day types. Follow the next cursor using after_id. |
| `splitCustomTimeRangeCategories.get` | `factorial.api.splitCustomTimeRangeCategories.get` | `read` | Reads a single Split custom time range category. |
| `splitCustomTimeRangeCategories.list` | `factorial.api.splitCustomTimeRangeCategories.list` | `read` | Reads all Split custom time range categories. Follow the next cursor using after_id. |
| `subprojects.create` | `factorial.api.subprojects.create` | `write` | ###### **What does it do?** This creates a new subproject. ###### **Is it related to other entities?** A subproject is always related to a project. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with a role in the project owning the subproject. |
| `subprojects.delete` | `factorial.api.subprojects.delete` | `destructive` | ###### **What does it do?** This deletes a subproject. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with a role in the project owning the subproject. |
| `subprojects.get` | `factorial.api.subprojects.get` | `read` | ###### **What does it do?** This reads all subprojects created ###### **What params does it accept?** - `ids`: retrieve only the subprojects that matches the ids passed in the request.\\n - `include_inputed_minutes`: if `true` we will perform the minutes calculations and will be return the total `inputed_minutes`. If the param is not passed in the request, its default value is `FALSE` so it will return `inputed_minutes: 0` and no minutes calculations will be performed. - `updated_after`: this parameter is needed to filter subprojects created or updated after a date. ###### **Is it related to other entities?** A subproject is always related to a project, so you can use the query params to list only the subprojects that are related to a specific project. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with the permission of read subprojects. |
| `subprojects.list` | `factorial.api.subprojects.list` | `read` | ###### **What does it do?** This reads all subprojects created ###### **What params does it accept?** - `ids`: retrieve only the subprojects that matches the ids passed in the request.\\n - `include_inputed_minutes`: if `true` we will perform the minutes calculations and will be return the total `inputed_minutes`. If the param is not passed in the request, its default value is `FALSE` so it will return `inputed_minutes: 0` and no minutes calculations will be performed. - `updated_after`: this parameter is needed to filter subprojects created or updated after a date. ###### **Is it related to other entities?** A subproject is always related to a project, so you can use the query params to list only the subprojects that are related to a specific project. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with the permission of read subprojects. Follow the next cursor using after_id. |
| `subprojects.rename` | `factorial.api.subprojects.rename` | `write` | ###### **What does it do?** This renames a subproject. ###### **Who can use it?** Only companies who have enabled the `projects_with_subprojects` feature and users with a role in the project owning the subproject. |
| `subprojects.update` | `factorial.api.subprojects.update` | `write` | ###### **What does it do?** This updates the subproject details. |
| `summaries.get` | `factorial.api.summaries.get` | `read` | This endpoint can be used to retrieve a list of `employee updates`. |
| `summaries.list` | `factorial.api.summaries.list` | `read` | This endpoint can be used to retrieve a list of `employee updates`. Follow the next cursor using after_id. |
| `supplements.create` | `factorial.api.supplements.create` | `destructive` | Creates a Supplement. |
| `supplements.delete` | `factorial.api.supplements.delete` | `destructive` | Deletes a Supplement. |
| `supplements.get` | `factorial.api.supplements.get` | `read` | Reads a single Supplement. |
| `supplements.list` | `factorial.api.supplements.list` | `read` | Reads all Supplements. Follow the next cursor using after_id. |
| `supplements.update` | `factorial.api.supplements.update` | `destructive` | Updates a Supplement unless it is an additional compensation supplement (In such case, you need to create a new one, then remove the old compensation supplement from the contract and add the newly created one to it). |
| `syncableStates.get` | `factorial.api.syncableStates.get` | `read` | Reads a single Syncable state. |
| `syncableStates.list` | `factorial.api.syncableStates.list` | `read` | Reads all Syncable states. Follow the next cursor using after_id. |
| `syncableSyncRuns.bulkUpsert` | `factorial.api.syncableSyncRuns.bulkUpsert` | `destructive` | Bulk upserts a Syncable sync run. |
| `syncableSyncRuns.get` | `factorial.api.syncableSyncRuns.get` | `read` | Reads a single Syncable sync run. |
| `syncableSyncRuns.list` | `factorial.api.syncableSyncRuns.list` | `read` | Reads all Syncable sync runs. Follow the next cursor using after_id. |
| `syncableSyncRuns.update` | `factorial.api.syncableSyncRuns.update` | `destructive` | Updates a Syncable sync run. |
| `syncRuns.create` | `factorial.api.syncRuns.create` | `destructive` | Creates a Sync run. |
| `syncRuns.get` | `factorial.api.syncRuns.get` | `read` | Reads a single Sync run. |
| `syncRuns.list` | `factorial.api.syncRuns.list` | `read` | Reads all Sync runs. Follow the next cursor using after_id. |
| `targetManagers.get` | `factorial.api.targetManagers.get` | `read` | Retrieves the participants' managers of a review process. |
| `targetManagers.list` | `factorial.api.targetManagers.list` | `read` | Retrieves the participants' managers of a review process. Follow the next cursor using after_id. |
| `taskFiles.delete` | `factorial.api.taskFiles.delete` | `destructive` | Deletes a Task file. |
| `taskFiles.get` | `factorial.api.taskFiles.get` | `read` | Reads a single Task file. |
| `taskFiles.list` | `factorial.api.taskFiles.list` | `read` | Reads all Task files. Follow the next cursor using after_id. |
| `tasks.bulkCreate` | `factorial.api.tasks.bulkCreate` | `destructive` | This endpoint creates a new task for each assignee. Use author_employee_id to set who authors the tasks, otherwise the first active employee of the company is used. |
| `tasks.bulkDelete` | `factorial.api.tasks.bulkDelete` | `destructive` | This endpoint allows to delete a list of tasks given the ids. |
| `tasks.bulkUpdate` | `factorial.api.tasks.bulkUpdate` | `write` | Bulk updates a Task. |
| `tasks.copy` | `factorial.api.tasks.copy` | `write` | This endpoint duplicates a task. |
| `tasks.create` | `factorial.api.tasks.create` | `destructive` | This endpoint creates a new task. Use author_employee_id to set who authors the task, otherwise the first active employee of the company is used. |
| `tasks.createComment` | `factorial.api.tasks.createComment` | `write` | Create comments a Task. |
| `tasks.delete` | `factorial.api.tasks.delete` | `destructive` | This endpoint deletes a task. |
| `tasks.get` | `factorial.api.tasks.get` | `read` | This endpoint retrieves all tasks created. |
| `tasks.list` | `factorial.api.tasks.list` | `read` | This endpoint retrieves all tasks created. Follow the next cursor using after_id. |
| `tasks.update` | `factorial.api.tasks.update` | `destructive` | This endpoint updates an existing task. |
| `taxonomies.get` | `factorial.api.taxonomies.get` | `read` | Reads a single Taxonomy. |
| `taxonomies.list` | `factorial.api.taxonomies.list` | `read` | Reads all Taxonomies. Follow the next cursor using after_id. |
| `taxRates.create` | `factorial.api.taxRates.create` | `write` | Creates a Tax rate. |
| `taxRates.get` | `factorial.api.taxRates.get` | `read` | Reads a single Tax rate. |
| `taxRates.list` | `factorial.api.taxRates.list` | `read` | Reads all Tax rates. Follow the next cursor using after_id. |
| `taxRates.update` | `factorial.api.taxRates.update` | `write` | Updates a Tax rate. Use a company API key for this operation. |
| `taxTypes.create` | `factorial.api.taxTypes.create` | `write` | Creates a Tax type. |
| `taxTypes.get` | `factorial.api.taxTypes.get` | `read` | Reads a single Tax type. |
| `taxTypes.list` | `factorial.api.taxTypes.list` | `read` | Reads all Tax types. Follow the next cursor using after_id. |
| `taxTypes.update` | `factorial.api.taxTypes.update` | `write` | Updates a Tax type. Use a company API key for this operation. |
| `teams.create` | `factorial.api.teams.create` | `destructive` | Create a team with a given name. Passing `parent_team_id` creates it as a sub-team of that parent (nested teams): it requires the nested teams feature — companies without it get a validation error — plus permission to manage the parent team, and the hierarchy is capped at 4 levels. |
| `teams.delete` | `factorial.api.teams.delete` | `destructive` | Delete a team. Its memberships are deleted with it. For companies with nested teams, a team that still has sub-teams cannot be deleted: the request fails and lists them, so move them to another parent team (or to the root) first. Deletion never cascades — sub-teams are never deleted along with their parent. |
| `teams.get` | `factorial.api.teams.get` | `read` | Gets all the teams. |
| `teams.list` | `factorial.api.teams.list` | `read` | Gets all the teams. Follow the next cursor using after_id. |
| `teams.move` | `factorial.api.teams.move` | `write` | Move a team under a different parent team, or to the root of the hierarchy. Requires the nested teams feature — companies without it get a forbidden error — plus permission to manage the moved team and both parents involved; the hierarchy is capped at 4 levels. The team keeps its direct members; inherited memberships are re-propagated asynchronously to the new ancestors. |
| `teams.update` | `factorial.api.teams.update` | `write` | Update a team. |
| `terminations.get` | `factorial.api.terminations.get` | `read` | This endpoint can be used to retrieve a list of termination `employee updates`. |
| `terminations.list` | `factorial.api.terminations.list` | `read` | This endpoint can be used to retrieve a list of termination `employee updates`. Follow the next cursor using after_id. |
| `timeRecords.bulkDelete` | `factorial.api.timeRecords.bulkDelete` | `destructive` | ###### **What does it do?** This endpoint is used to bulk delete all the time records in a particular `date` for a specific `project_worker_id`. |
| `timeRecords.bulkProcess` | `factorial.api.timeRecords.bulkProcess` | `destructive` | ###### **What does it do?** This versatile endpoint allows for the creation, update, or deletion of a time record associated with an `attendance_shift_id`. To achieve this, provide an array of items with the following structure: ```json [{ "time_record_id": number \| null, "attendance_shift_id": number \| null, "project_worker_id": number \| null, "subproject_id": number \| null }] ``` - If no `time_record_id` provided, a created will be performed with the other data that will be required (except for `subproject_id`, that is always optional). - If `time_record_id but no other data provided, then the action will be a **delete**. - If `time_record_id` and more data, then it's an **update**. Please note: The relationship between `time_record` and `attendance_shift` is unique. In the provided array of items, if two items have exactly the same `attendance_shift_id`, only the last action specified will be executed, **unless the first action is a delete and the second one an update**. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature. |
| `timeRecords.create` | `factorial.api.timeRecords.create` | `write` | ###### **What does it do?** "This endpoint is used to create time records. A time record is an entity that establishes a mandatory relationship between `project_worker` and `attendance_shift_id`, and optionally with `subproject`. For a successful creation of a `time_record`, the `project_worker` must be **assigned**, and the associated `project` must be **active**." ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to create `time_records`. |
| `timeRecords.delete` | `factorial.api.timeRecords.delete` | `destructive` | Deletes a Time record. |
| `timeRecords.get` | `factorial.api.timeRecords.get` | `read` | ###### **What does it do?** This endpoint reads and retrieves a list of time records. You can utilize URL parameters to filter the results. ###### **What params does it accept?** - `ids`: retrieve only the time records that matches the `ids` passed in the request. - `project_workers_ids`: Retrieve only the time records assigned to any `project_workers_ids` passed in the request. - `subproject_ids`: retrieve only the time records related with any `subproject_ids` passed in the request. - `attendance_shift_ids`: retrieve only the time records related with any `attendance_shift_ids` passed in the request. - `employee_ids`: ⚠️ This param, will be deprecated soon. **Please use `project_worker_ids` param instead.** - `month`: Filter time records created in a specific month of the year. - `year`: To be used with the `month` parameter to filter time records created in a particular period. - `updated_after`: this parameter is needed to filter time records created or updated after a date. ###### **Is it related to other entities?** A `time_record` is mandatory related to a `project_worker_id` and an `attendance_shift_id`. Optionally, it can be related to a subproject. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to read time_records. |
| `timeRecords.list` | `factorial.api.timeRecords.list` | `read` | ###### **What does it do?** This endpoint reads and retrieves a list of time records. You can utilize URL parameters to filter the results. ###### **What params does it accept?** - `ids`: retrieve only the time records that matches the `ids` passed in the request. - `project_workers_ids`: Retrieve only the time records assigned to any `project_workers_ids` passed in the request. - `subproject_ids`: retrieve only the time records related with any `subproject_ids` passed in the request. - `attendance_shift_ids`: retrieve only the time records related with any `attendance_shift_ids` passed in the request. - `employee_ids`: ⚠️ This param, will be deprecated soon. **Please use `project_worker_ids` param instead.** - `month`: Filter time records created in a specific month of the year. - `year`: To be used with the `month` parameter to filter time records created in a particular period. - `updated_after`: this parameter is needed to filter time records created or updated after a date. ###### **Is it related to other entities?** A `time_record` is mandatory related to a `project_worker_id` and an `attendance_shift_id`. Optionally, it can be related to a subproject. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature and users with the permission to read time_records. Follow the next cursor using after_id. |
| `timeRecords.updateObservations` | `factorial.api.timeRecords.updateObservations` | `write` | ###### **What does it do?** Sets or clears the comment (observations) for a flexible time record (one without an attendance shift). Pass `observations: null` to delete the comment. ###### **What params does it accept?** - `observations`: the comment content, or `null` to remove the comment. ###### **Who can use it?** Only companies who have enabled the `projects_management` feature. |
| `timeRecords.updateProjectWorker` | `factorial.api.timeRecords.updateProjectWorker` | `write` | ###### **What does it do?** This endpoint is used to change the project that an employee (`project_worker`) has assigned to an `attendance_shift`. |
| `timeSettingsBreakConfigurations.create` | `factorial.api.timeSettingsBreakConfigurations.create` | `write` | Creates a Break configuration. |
| `timeSettingsBreakConfigurations.get` | `factorial.api.timeSettingsBreakConfigurations.get` | `read` | Reads a single Break configuration. |
| `timeSettingsBreakConfigurations.list` | `factorial.api.timeSettingsBreakConfigurations.list` | `read` | Reads all Break configurations. Follow the next cursor using after_id. |
| `timeSettingsBreakConfigurations.update` | `factorial.api.timeSettingsBreakConfigurations.update` | `write` | Updates a Break configuration. |
| `trainingClasses.create` | `factorial.api.trainingClasses.create` | `destructive` | Creates a Training class. |
| `trainingClasses.delete` | `factorial.api.trainingClasses.delete` | `destructive` | Deletes a Training class. |
| `trainingClasses.get` | `factorial.api.trainingClasses.get` | `read` | Reads a single Training class. |
| `trainingClasses.list` | `factorial.api.trainingClasses.list` | `read` | Reads all Training classes. Follow the next cursor using after_id. |
| `trainingClasses.update` | `factorial.api.trainingClasses.update` | `destructive` | Updates a Training class. |
| `trainingMemberships.bulkCreate` | `factorial.api.trainingMemberships.bulkCreate` | `destructive` | Creates training memberships in bulk. |
| `trainingMemberships.bulkDestroy` | `factorial.api.trainingMemberships.bulkDestroy` | `destructive` | Deletes training memberships in bulk. |
| `trainingMemberships.get` | `factorial.api.trainingMemberships.get` | `read` | Reads a single Training membership. |
| `trainingMemberships.list` | `factorial.api.trainingMemberships.list` | `read` | Reads all Training memberships. Follow the next cursor using after_id. |
| `trainingMemberships.update` | `factorial.api.trainingMemberships.update` | `destructive` | Update a training membership. Use a company API key for this operation. |
| `trainings.bulkDelete` | `factorial.api.trainings.bulkDelete` | `destructive` | Bulk deletes a Training. |
| `trainings.bulkUpdateCatalog` | `factorial.api.trainings.bulkUpdateCatalog` | `write` | Bulk update catalogs a Training. |
| `trainings.create` | `factorial.api.trainings.create` | `destructive` | Creates a Training. |
| `trainings.delete` | `factorial.api.trainings.delete` | `destructive` | Deletes a Training. |
| `trainings.get` | `factorial.api.trainings.get` | `read` | Reads a single Training. |
| `trainings.list` | `factorial.api.trainings.list` | `read` | Reads all Trainings. Follow the next cursor using after_id. |
| `trainings.update` | `factorial.api.trainings.update` | `write` | Updates a Training. |
| `trainings.updateStatus` | `factorial.api.trainings.updateStatus` | `destructive` | Update statuses a Training. |
| `trainingsCategories.create` | `factorial.api.trainingsCategories.create` | `write` | Creates a Category. |
| `trainingsCategories.delete` | `factorial.api.trainingsCategories.delete` | `destructive` | Deletes a Category. |
| `trainingsCategories.get` | `factorial.api.trainingsCategories.get` | `read` | Reads a single Category. |
| `trainingsCategories.list` | `factorial.api.trainingsCategories.list` | `read` | Reads all Categories. Follow the next cursor using after_id. |
| `transactions.get` | `factorial.api.transactions.get` | `read` | Reads a single Transaction. |
| `transactions.list` | `factorial.api.transactions.list` | `read` | Reads all Transactions. Follow the next cursor using after_id. |
| `treeNodes.list` | `factorial.api.treeNodes.list` | `read` | Fetch Job Catalog Tree Node. For now only admins can see all the nodes' information, regular users won't have access to the nodes' information. In general there are four node types level, function, role and family. Follow the next cursor using after_id. |
| `types.get` | `factorial.api.types.get` | `read` | Fetch one or all procurement types for the company. |
| `types.list` | `factorial.api.types.list` | `read` | Fetch one or all procurement types for the company. Follow the next cursor using after_id. |
| `values.create` | `factorial.api.values.create` | `destructive` | Creates a Value. |
| `values.get` | `factorial.api.values.get` | `read` | Reads a single Value. |
| `values.list` | `factorial.api.values.list` | `read` | Reads all Values. Follow the next cursor using after_id. |
| `values.update` | `factorial.api.values.update` | `write` | Updates a Value. |
| `webhookSubscriptions.create` | `factorial.api.webhookSubscriptions.create` | `destructive` | Creates a Webhook subscription. The request takes the verification challenge from the connected tenant. |
| `webhookSubscriptions.delete` | `factorial.api.webhookSubscriptions.delete` | `destructive` | Deletes a Webhook subscription. |
| `webhookSubscriptions.get` | `factorial.api.webhookSubscriptions.get` | `read` | Reads a single Webhook subscription. |
| `webhookSubscriptions.list` | `factorial.api.webhookSubscriptions.list` | `read` | Reads all Webhook subscriptions. Follow the next cursor using after_id. |
| `webhookSubscriptions.update` | `factorial.api.webhookSubscriptions.update` | `destructive` | Updates a Webhook subscription. |
| `workAreas.archive` | `factorial.api.workAreas.archive` | `write` | Archives a Work area. |
| `workAreas.create` | `factorial.api.workAreas.create` | `write` | Creates a Work area. |
| `workAreas.get` | `factorial.api.workAreas.get` | `read` | Reads a single Work area. |
| `workAreas.list` | `factorial.api.workAreas.list` | `read` | Reads all Work areas. Follow the next cursor using after_id. |
| `workAreas.unarchive` | `factorial.api.workAreas.unarchive` | `write` | Unarchives a Work area. |
| `workAreas.update` | `factorial.api.workAreas.update` | `write` | Updates a Work area. |
| `workedTimes.get` | `factorial.api.workedTimes.get` | `read` | Reads a single Worked time. |
| `workedTimes.list` | `factorial.api.workedTimes.list` | `read` | Reads all Worked times. Follow the next cursor using after_id. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/factorial

## License

Apache-2.0
