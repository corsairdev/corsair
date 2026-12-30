# @corsair-dev/nmbrs

Work with Nmbrs employee records, company payroll settings, hours, leave and wage components.

## Install

```bash
pnpm add @corsair-dev/nmbrs
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `absenceManagers.listByDebtor` | `nmbrs.api.absenceManagers.listByDebtor` | `read` | Get list of all absence case managers of a specific debtor. |
| `absenceRegistrations.create` | `nmbrs.api.absenceRegistrations.create` | `destructive` | Add a new absence registration to an existing open absence dossier (partial recovery). When the absence percentage changes (e.g. from 100% to 50%), a new registration is added within the dossier and the previously active registration is closed automatically. Only registration-level data (start date, registration date, percentage, remark) is set here; dossier-level data (file type, case manager, task, cause, mobility issues) is set once when the dossier is created via POST /api/companies/{companyId}/employees/{employeeId}/absences. The returned absenceId matches absenceId in the employeeAbsences array of GET /api/companies/{companyId}/employees/absences. Use a percentage greater than 0; for full recovery (0%) use the recovery endpoint instead. remark must not contain medical information. |
| `absenceRegistrations.update` | `nmbrs.api.absenceRegistrations.update` | `destructive` | Update an active absence registration within an open absence dossier. Two use cases, distinguished by whether endDate and registrationEndDate are filled: 1. In-place correction — update fields (e.g. percentage, remark, dates) on the currently active registration without closing it. Leave endDate and registrationEndDate null. 2. Full recovery — close the active registration and seal the absence case. Provide both endDate (last day of absence) and registrationEndDate (reporting date) together. The percentage is preserved; e.g. a 50% registration stays at 50% in the historical record. When closing, endDate and registrationEndDate must both be provided; providing only one returns 400 with invalid-params. endDate must be on or after startDate. percentage must be greater than 0. The absenceId path parameter matches absenceId in the employeeAbsences array of GET /api/companies/{companyId}/employees/absences. |
| `absences.create` | `nmbrs.api.absences.create` | `destructive` | Create an employee absence: opens a new absence dossier and records the first absence registration. Covers both legacy Absence_Insert and Absence2_Insert operations. The returned absenceDossierId matches absenceDossierId on dossiers in GET /api/companies/{companyId}/employees/absences. The returned absenceId matches absenceId in the employeeAbsences array of that GET response. remark must not contain medical information. The first workflow action in Nmbrs is applied by default; selecting a task is out of scope for this API. |
| `absences.listByCompany` | `nmbrs.api.absences.listByCompany` | `read` | Get absences (sickness) history of all employees within a company. |
| `accountantContacts.getByDebtor` | `nmbrs.api.accountantContacts.getByDebtor` | `read` | Get list of all accountant contact persons set to the debtor. |
| `addresses.create` | `nmbrs.api.addresses.create` | `destructive` | Update the address of a specific employee. A new address entry will be created in Nmbrs. |
| `addresses.listCompany` | `nmbrs.api.addresses.listCompany` | `read` | Get addresses history for a company. |
| `addresses.listEmployees` | `nmbrs.api.addresses.listEmployees` | `read` | Get addresses from all employees of a company. For each employee, this call returns the mutation history. |
| `bankAccounts.create` | `nmbrs.api.bankAccounts.create` | `destructive` | Create a new bank account for a specific employee for the current period. |
| `bankAccounts.listCompany` | `nmbrs.api.bankAccounts.listCompany` | `read` | Get bank accounts history for a company. |
| `bankAccounts.listEmployees` | `nmbrs.api.bankAccounts.listEmployees` | `read` | Get bank accounts from all employees of a company. For each employee, this call returns the bank account history. |
| `bankAccounts.update` | `nmbrs.api.bankAccounts.update` | `destructive` | Update an existing employee bank account. Only the provided fields will be updated. |
| `children.listByCompany` | `nmbrs.api.children.listByCompany` | `read` | Get employees children settings. Reflects the current settings of the employee(s). |
| `companies.list` | `nmbrs.api.companies.list` | `read` | Get list of companies the user has access to. |
| `companies.listByDebtor` | `nmbrs.api.companies.listByDebtor` | `read` | Get companies inside the provided debtor. |
| `companyCars.listByCompany` | `nmbrs.api.companyCars.listByCompany` | `read` | Get lease car data for employees of a company. For each employee, this call returns the mutation history. |
| `contactPersons.listByCompany` | `nmbrs.api.contactPersons.listByCompany` | `read` | Get the contact persons set for a company. There's no history on these values. |
| `contracts.create` | `nmbrs.api.contracts.create` | `destructive` | Create a new contract for a specific employee. |
| `contracts.delete` | `nmbrs.api.contracts.delete` | `destructive` | Delete a specific contract linked to an employee. The contract is permanently removed and cannot be recovered. |
| `contracts.listByCompany` | `nmbrs.api.contracts.listByCompany` | `read` | Get contracts from all employees of a company. For each employee, this call returns the mutation history. |
| `contracts.update` | `nmbrs.api.contracts.update` | `destructive` | Update an existent contract for a specific employee. |
| `costCenters.listByCompany` | `nmbrs.api.costCenters.listByCompany` | `read` | Get cost centers from all employees of a company. For each employee, this call returns the cost center history. |
| `costCenters.listCompany` | `nmbrs.api.costCenters.listCompany` | `read` | Get cost centers available in a company. |
| `costCenters.update` | `nmbrs.api.costCenters.update` | `write` | Update employee's cost center object. |
| `costPerHour.listByCompany` | `nmbrs.api.costPerHour.listByCompany` | `read` | Get the estimated cost per hour of employees. |
| `costUnits.listByCompany` | `nmbrs.api.costUnits.listByCompany` | `read` | Get company cost units. |
| `countries.list` | `nmbrs.api.countries.list` | `read` | Get list of all countries according to ISO standard. |
| `days.create` | `nmbrs.api.days.create` | `destructive` | Create fixed worked days for an employee. |
| `days.listByEmployee` | `nmbrs.api.days.listByEmployee` | `read` | Get fixed days of an employee. |
| `debtors.get` | `nmbrs.api.debtors.get` | `read` | Get debtor info. |
| `debtors.list` | `nmbrs.api.debtors.list` | `read` | Get list of debtors the user has access to. On business environments, only one debtor is present. |
| `debtors.listByDebtor` | `nmbrs.api.debtors.listByDebtor` | `read` | Get list of all debtor tags added to the debtor. |
| `departments.listByCompany` | `nmbrs.api.departments.listByCompany` | `read` | Get departments from all employees of a company. For each employee, this call returns the mutation history. |
| `departments.listByDebtor` | `nmbrs.api.departments.listByDebtor` | `read` | Get list of all departments of a specific debtor. |
| `departments.update` | `nmbrs.api.departments.update` | `write` | Update the department of a specific employee. Each employee can have only one department at a time. |
| `documentFolders.list` | `nmbrs.api.documentFolders.list` | `read` | Get available document folders of employee documents. Document folders are the same for all employees within the same company. |
| `documents.upload` | `nmbrs.api.documents.upload` | `destructive` | Upload employee document. |
| `documentTypes.list` | `nmbrs.api.documentTypes.list` | `read` | Get available document types for employee documents. Document types are the same for all employees within the same company. |
| `employees.create` | `nmbrs.api.employees.create` | `destructive` | Create a new employee in a company. Using this call, you can create an employee with personal information added to the employee. An employeeId will be returned and can be used to update other employee endpoints as contracts, schedule, salary, etc. |
| `employees.get` | `nmbrs.api.employees.get` | `read` | Get detailed information about a specific employee. The data returned is detailed and refers to the latest entry on current period of the company. |
| `employees.listByCompany` | `nmbrs.api.employees.listByCompany` | `read` | Get list of all employees from a company. Returns the current period data of each employee. Useful to map the employees available. |
| `employees.listByPayrollRun` | `nmbrs.api.employees.listByPayrollRun` | `read` | Get the employees that are processed in a specific payroll run. |
| `employeeTemplates.listByCompany` | `nmbrs.api.employeeTemplates.listByCompany` | `read` | Get available default employee templates by company. |
| `employments.clearEndOfService` | `nmbrs.api.employments.clearEndOfService` | `destructive` | Remove the end of service date and end of contract reason from a specific employment, reopening the employment as active. SOAP equivalent: Service_RemoveOutService. |
| `employments.create` | `nmbrs.api.employments.create` | `destructive` | Create a new employment for the employee. |
| `employments.delete` | `nmbrs.api.employments.delete` | `destructive` | Permanently deletes an employment for the specified employee. The employment must exist and belong to the given employee; otherwise the request returns 404. Deleted employments cannot be recovered. |
| `employments.get` | `nmbrs.api.employments.get` | `read` | Get the available end of contract reasons per the year provided. |
| `employments.listByCompany` | `nmbrs.api.employments.listByCompany` | `read` | Get employments from all employees of a company. |
| `employments.update` | `nmbrs.api.employments.update` | `destructive` | Update the seniority date of an employee's employment object or the End of Service date and Reason. |
| `extraFields.listByCompany` | `nmbrs.api.extraFields.listByCompany` | `read` | Get employees extra fields from a company. Filter by extra field id. |
| `extraFieldSettings.listByCompany` | `nmbrs.api.extraFieldSettings.listByCompany` | `read` | Get a company's extra field settings. |
| `fixedHours.create` | `nmbrs.api.fixedHours.create` | `destructive` | Create fixed hours into an employee. The fixed hours components are applied to the period they are created and to further periods until the end year and end period is specified. For example, if the employee has some kind of travel allowance that must be on his payslip every period, it can be created as a fixed hour. |
| `fixedHours.listByEmployee` | `nmbrs.api.fixedHours.listByEmployee` | `read` | Get fixed hour components of an employee. The fixed hours components are applied to the period they are added into and to further periods until the end year and end period is specified. For example, if the employee has some kind of travel allowance that must be on his payslip every period, it can be added as a fixed hour. |
| `fixedHours.update` | `nmbrs.api.fixedHours.update` | `destructive` | Update an employee fixed hours component. |
| `fixedWageComponents.create` | `nmbrs.api.fixedWageComponents.create` | `destructive` | Create a new fixed wage component for a specific employee. |
| `fixedWageComponents.listCompany` | `nmbrs.api.fixedWageComponents.listCompany` | `read` | Get fixed wagecomponents for the chosen company. |
| `fixedWageComponents.listEmployees` | `nmbrs.api.fixedWageComponents.listEmployees` | `read` | Get Fixed Wage components from all employees of a company for a period. |
| `fixedWageComponents.update` | `nmbrs.api.fixedWageComponents.update` | `destructive` | Update fixed wage component for a specific employee. |
| `functions.listByCompany` | `nmbrs.api.functions.listByCompany` | `read` | Get functions from all employees of a company. For each employee, this call returns the mutation history. |
| `functions.listByDebtor` | `nmbrs.api.functions.listByDebtor` | `read` | Get list of all functions of a specific debtor. |
| `functions.update` | `nmbrs.api.functions.update` | `write` | Update the function of a specific employee. Each employee can have only one function at a time. |
| `hourCodes.listByCompany` | `nmbrs.api.hourCodes.listByCompany` | `read` | Get list of hour codes available from the company. Those hour codes can be used to insert hour components on employee level. For example, if the hour code 3045 is available, you can use it to insert a Bonus to the employee. |
| `hours.delete` | `nmbrs.api.hours.delete` | `destructive` | Delete employee hours. |
| `labourAgreementSettings.listByCompany` | `nmbrs.api.labourAgreementSettings.listByCompany` | `read` | Get labour agreement settings for employees of a company. For each employee, this call returns the mutation history. |
| `leaveBalances.listByCompany` | `nmbrs.api.leaveBalances.listByCompany` | `read` | Get employees leave balances from a company. A company can have up to 4 leave groups. |
| `leaveGroups.listByCompany` | `nmbrs.api.leaveGroups.listByCompany` | `read` | Get leave groups available in a company. A company can have up to 4 leave groups defined. |
| `leaveRequests.create` | `nmbrs.api.leaveRequests.create` | `destructive` | Create a leave request for a specific employee, including the status of the request. |
| `leaveRequests.delete` | `nmbrs.api.leaveRequests.delete` | `destructive` | To delete a leave request made by an employee. |
| `leaveRequests.listByCompany` | `nmbrs.api.leaveRequests.listByCompany` | `read` | Get leave request history of employees. |
| `managers.listByCompany` | `nmbrs.api.managers.listByCompany` | `read` | Get managers from all employees of a company For each employee, this call returns the mutation history. |
| `managers.listByDebtor` | `nmbrs.api.managers.listByDebtor` | `read` | Get list of all managers of a specific debtor. |
| `managers.update` | `nmbrs.api.managers.update` | `write` | Update the managerof a specific employee. Each employee can have only one manager at a time. |
| `parentalLeave.listByCompany` | `nmbrs.api.parentalLeave.listByCompany` | `read` | Retrieve the parental leave history for all employees in a company. Returns registered parental leave periods including start date, end date, and leave type. For general leave requests, use the leave requests endpoint. |
| `partners.listByCompany` | `nmbrs.api.partners.listByCompany` | `read` | Get partner information for all employees of a company. When employeeId is provided, returns partner information for that employee only. |
| `payrollRuns.listByCompany` | `nmbrs.api.payrollRuns.listByCompany` | `read` | Get payroll runs processed for a company within a certain year. A payroll run can span over multiple periods within the same year. |
| `payrollWorkflows.get` | `nmbrs.api.payrollWorkflows.get` | `read` | Retrieve the payroll processing workflow of a company for a given year, including every track (payroll run, wage tax declaration, pension export, period) and the status of each action within it. Provide only the year to retrieve all periods of that year in a single call. Add a period to narrow the result to one period. If neither is provided, the current year is returned. |
| `pensionExports.listByCompany` | `nmbrs.api.pensionExports.listByCompany` | `read` | Get pension exports of a company for a specific year. |
| `periods.getCurrent` | `nmbrs.api.periods.getCurrent` | `read` | Get what is the current period of a company. This information is very important to know which period to send in hour components, for example. |
| `personalInfo.listByCompany` | `nmbrs.api.personalInfo.listByCompany` | `read` | Get detailed information from all employees of a company, including the historical changes. |
| `personalInfo.update` | `nmbrs.api.personalInfo.update` | `destructive` | Update employee personal info (basic,birth and contact). |
| `privateInfo.listByCompany` | `nmbrs.api.privateInfo.listByCompany` | `read` | Get private information, like BSN, from all employees of a company. For each employee, this call returns the mutation history. |
| `privateInfo.updateSocialSecurityNumber` | `nmbrs.api.privateInfo.updateSocialSecurityNumber` | `destructive` | Update an employee's social security number. |
| `salaries.create` | `nmbrs.api.salaries.create` | `destructive` | Update the salary of a specific employee. A new salary entry will be created in Nmbrs. |
| `salaries.listByCompany` | `nmbrs.api.salaries.listByCompany` | `read` | Get salaries from all employees of a company. For each employee, this call returns the mutation history. |
| `salaryTables.getContent` | `nmbrs.api.salaryTables.getContent` | `read` | Retrieve all scales for a specific salary table version linked to a company. Each scale includes its identifier, code, steps (each with step identifier and wage amounts per period). |
| `salaryTables.listByCompany` | `nmbrs.api.salaryTables.listByCompany` | `read` | Get salary table settings history for a company. |
| `salaryTables.listVersions` | `nmbrs.api.salaryTables.listVersions` | `read` | Get the version history of a salary table, as reflected in Nmbrs Payroll. Use in combination with Get salary table content to get the values of salary steps within a specific version. |
| `schedules.create` | `nmbrs.api.schedules.create` | `destructive` | Update the schedule of a specific employee. A new schedule entry will be created in Nmbrs. |
| `schedules.listCompany` | `nmbrs.api.schedules.listCompany` | `read` | Get fulltime schedules settings of a company. |
| `schedules.listEmployees` | `nmbrs.api.schedules.listEmployees` | `read` | Get schedules from all employees of a company. For each employee, this call returns the mutation history. |
| `subscriptions.get` | `nmbrs.api.subscriptions.get` | `read` | Get details from the subscription, status and tier purchased. |
| `svwSettings.create` | `nmbrs.api.svwSettings.create` | `destructive` | Create SVW settings of a specific employee. A new SVW settings entry will be created in Nmbrs, starting from the applied start period. |
| `svwSettings.getCompany` | `nmbrs.api.svwSettings.getCompany` | `read` | Retrieve the company's SVW table (Dutch social insurance) settings, including sector classification, collective labour agreement (CAO) codes, and employer contribution rates for WGA, ZW, and AOF. These settings determine the employer's social insurance obligations for payroll processing. |
| `svwSettings.listEmployees` | `nmbrs.api.svwSettings.listEmployees` | `read` | Get SVW settings of employees of a company. |
| `userAccounts.getCurrent` | `nmbrs.api.userAccounts.getCurrent` | `read` | Get user information. |
| `userAccounts.listEmployees` | `nmbrs.api.userAccounts.listEmployees` | `read` | Get employees user accounts of the type 'employee login' in Nmbrs. |
| `userAccounts.listManagers` | `nmbrs.api.userAccounts.listManagers` | `read` | Get managers user accounts of the type 'manager login' in Nmbrs. |
| `variableDays.create` | `nmbrs.api.variableDays.create` | `destructive` | The variable days are applied only on the period they are added into. |
| `variableDays.listByEmployee` | `nmbrs.api.variableDays.listByEmployee` | `read` | Get variable worked days per employee. |
| `variableHours.create` | `nmbrs.api.variableHours.create` | `destructive` | Create variable hours into an employee. The variable hours components are applied only on the period they are added into. |
| `variableHours.listByEmployee` | `nmbrs.api.variableHours.listByEmployee` | `read` | Get variable hour components of an employee. The variable hours components are applied only on the period they are added into. |
| `variableHours.update` | `nmbrs.api.variableHours.update` | `destructive` | Update employee variable hours. |
| `variableWageComponents.create` | `nmbrs.api.variableWageComponents.create` | `destructive` | Create a employee variable wage component. |
| `variableWageComponents.createMany` | `nmbrs.api.variableWageComponents.createMany` | `destructive` | Create variable wage components for one or more employees of a company in a single call. The request holds a list of employees. Each employee entry contains employeeId, periodDetails (year and period), and wageComponentItems. Every wage component in that list is created for the same period, taken from periodDetails. Every employee must belong to the company in the path. Limits: - employees and each wageComponentItems list must contain at least 1 entry. - The total number of wage components across all employees must not exceed 100. A request above this limit is rejected with 400 and nothing is created. The same employeeId may appear in more than one employee entry, for example to create components in two different periods. Each entry is processed independently and in request order. Each wage component follows the same business rules as POST /api/employees/{employeeId}/variablewagecomponent. If the employee entry fails (employee not found in the company, or invalid period), no component is created for that entry. The error is returned on the employee result and repeated on each of its wage component items. The response is 207 Multi-Status. results holds one entry per employee entry (in request order, identified by employeeIndex). Each entry holds one outcome per wage component in wageComponentItems (identified by index and the optional client-supplied reference). A created item returns variableWagecomponentId. A failed item returns error. A failed item or employee entry does not prevent the other items or entries from being processed. Partial success is possible. The whole request is rejected with 400 (and nothing is created) when the body cannot be parsed, a list is missing or empty, the 100-component limit is exceeded, or an employee entry or wage component item does not match its schema. |
| `variableWageComponents.listCompany` | `nmbrs.api.variableWageComponents.listCompany` | `read` | Get variable wagecomponents for the chosen company. |
| `variableWageComponents.listEmployees` | `nmbrs.api.variableWageComponents.listEmployees` | `read` | Get variable wagecomponents from all employees for a given period. |
| `variableWageComponents.update` | `nmbrs.api.variableWageComponents.update` | `destructive` | Update variable wage component for a specific employee. |
| `wageComponents.delete` | `nmbrs.api.wageComponents.delete` | `destructive` | Delete employee wagecomponent. |
| `wageModels.listByCompany` | `nmbrs.api.wageModels.listByCompany` | `read` | Get company wage models per period. Returns the available wage codes for employees of this company in the period consulted. If no period is used it returns the current period information. |
| `wageTaxes.listByCompany` | `nmbrs.api.wageTaxes.listByCompany` | `read` | Get wage taxes of a company for a specific year. |
| `wageTaxSettings.create` | `nmbrs.api.wageTaxSettings.create` | `destructive` | Create employee's wage tax settings. A new entry is created in Nmbrs, starting from the applied start period. |
| `wageTaxSettings.listByCompany` | `nmbrs.api.wageTaxSettings.listByCompany` | `read` | Get wage tax settings for employees of a company For each employee, this call returns the mutation history. |
| `workCosts.listByCompany` | `nmbrs.api.workCosts.listByCompany` | `read` | Get the work-related costs scheme of a company for a specific year. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nmbrs

## License

Apache-2.0
