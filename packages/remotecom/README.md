# @corsair-dev/remotecom

Manage people, time off, expenses, contractors and payroll in Remote.

## Install

```bash
pnpm add @corsair-dev/remotecom
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `remotecom.api.account.get` | `read` | Read which company and user this token belongs to. |
| `benefits.list` | `remotecom.api.benefits.list` | `read` | List the benefits each person was offered or has, with their cost in cents. |
| `benefits.listByCountry` | `remotecom.api.benefits.listByCountry` | `read` | List the benefits by country. |
| `benefits.listRenewals` | `remotecom.api.benefits.listRenewals` | `read` | List the benefit plans that have to be renewed. |
| `billing.download` | `remotecom.api.billing.download` | `read` | Download an invoice from Remote as a PDF in base64. |
| `billing.get` | `remotecom.api.billing.get` | `read` | Read one invoice or credit note from Remote with its lines. Amounts are in cents. |
| `billing.getBreakdown` | `remotecom.api.billing.getBreakdown` | `read` | Read what an invoice from Remote is made of, person by person. Amounts are in cents. Salaries are personal data: show them only to people who may see them. |
| `billing.list` | `remotecom.api.billing.list` | `read` | List the invoices and credit notes from Remote to the company. Amounts are in cents. |
| `companies.get` | `remotecom.api.companies.get` | `read` | Read the company. Its bank details are left out. |
| `companies.getComplianceProfile` | `remotecom.api.companies.getComplianceProfile` | `read` | Read the compliance state of the company. |
| `companies.list` | `remotecom.api.companies.list` | `read` | List the companies the token can see. |
| `companies.listActions` | `remotecom.api.companies.listActions` | `read` | List what waits for the company to act on. |
| `companies.listLegalEntities` | `remotecom.api.companies.listLegalEntities` | `read` | List the legal entities of the company. |
| `companies.listPayCodes` | `remotecom.api.companies.listPayCodes` | `read` | List the pay codes of a legal entity, for payItems.createMany. |
| `contractAmendments.check` | `remotecom.api.contractAmendments.check` | `read` | Check whether a contract change would apply at once, without a review by Remote. |
| `contractAmendments.create` | `remotecom.api.contractAmendments.create` | `destructive` | Change the contract of a person, such as salary, hours or job title. Remote reviews it for employees of record. For Global Payroll nobody at Remote does, and it applies on its effective date, at once if that is today or earlier. |
| `contractAmendments.get` | `remotecom.api.contractAmendments.get` | `read` | Read one request to change a contract. Salaries are personal data: show them only to people who may see them. |
| `contractAmendments.getForm` | `remotecom.api.contractAmendments.getForm` | `read` | Read which fields of a contract can change, as a JSON Schema. |
| `contractAmendments.list` | `remotecom.api.contractAmendments.list` | `read` | List the requests to change a contract. Salaries are personal data: show them only to people who may see them. |
| `contractorInvoices.get` | `remotecom.api.contractorInvoices.get` | `read` | Read one invoice of a contractor. Amounts are in cents. |
| `contractorInvoices.list` | `remotecom.api.contractorInvoices.list` | `read` | List the invoices of contractors. Amounts are in cents. |
| `contractors.activate` | `remotecom.api.contractors.activate` | `destructive` | Bring back a contractor who was deactivated, with their account and last contract. |
| `contractors.deactivate` | `remotecom.api.contractors.deactivate` | `destructive` | Archive a contractor and turn off their account. |
| `contractors.listCurrencies` | `remotecom.api.contractors.listCurrencies` | `read` | List the currencies a contractor can be paid in. |
| `contractors.listRates` | `remotecom.api.contractors.listRates` | `read` | Read the pay rate of a contractor. Salaries are personal data: show them only to people who may see them. |
| `contractorTerminations.create` | `remotecom.api.contractorTerminations.create` | `destructive` | End the work of a Contractor of Record. The contractor gets a stop work order on the termination date, today if it is today. |
| `contractorTerminations.list` | `remotecom.api.contractorTerminations.list` | `read` | List the requests to end work with Contractors of Record. |
| `costCalculator.estimate` | `remotecom.api.costCalculator.estimate` | `read` | Calculate what it costs to employ someone in a country. Nothing is saved. Amounts are in cents. |
| `costCalculator.listCountries` | `remotecom.api.costCalculator.listCountries` | `read` | List the countries and regions of the cost calculator with their region_slug. |
| `countries.getForm` | `remotecom.api.countries.getForm` | `read` | Read which fields a form needs in a country, as a JSON Schema. form is a name such as employment_basic_information, contract_details or contract_amendment. |
| `countries.list` | `remotecom.api.countries.list` | `read` | List the countries Remote supports, with the names of their forms. |
| `countries.listHolidays` | `remotecom.api.countries.listHolidays` | `read` | List the public holidays of a country in a year. |
| `currencies.convert` | `remotecom.api.currencies.convert` | `read` | Convert an amount in cents with the rate Remote uses today. |
| `customFields.list` | `remotecom.api.customFields.list` | `read` | List the custom fields of the company. |
| `customFields.setValue` | `remotecom.api.customFields.setValue` | `write` | Set the value of a custom field for a person. |
| `departments.create` | `remotecom.api.departments.create` | `write` | Create a department. |
| `departments.list` | `remotecom.api.departments.list` | `read` | List the departments of the company. |
| `employments.cancelOnboarding` | `remotecom.api.employments.cancelOnboarding` | `destructive` | Cancel the onboarding of a person who has not signed the contract yet. |
| `employments.create` | `remotecom.api.employments.create` | `destructive` | Create an employment for a new hire. Remote starts the onboarding when you invite the person with employments.invite. The fields differ by country: read them with countries.getForm. |
| `employments.get` | `remotecom.api.employments.get` | `read` | Read one person: job, status, department, manager, dates and onboarding tasks. Personal and login email, salary, contract, bank details, home address, national IDs and emergency contact are left out: employments.reveal reads them. |
| `employments.getJob` | `remotecom.api.employments.getJob` | `read` | Read the job of a person. |
| `employments.invite` | `remotecom.api.employments.invite` | `destructive` | Email a new hire the invitation to sign up with Remote. Their contract and pricing plan have to be filled in first. |
| `employments.list` | `remotecom.api.employments.list` | `read` | List the people who work for the company, as employees or contractors. Personal and login email addresses are left out. The email filter looks at the login address. |
| `employments.listContractDocuments` | `remotecom.api.employments.listContractDocuments` | `read` | List the contract documents of a contractor and their signature status. |
| `employments.listContracts` | `remotecom.api.employments.listContracts` | `read` | List the contracts of a person with their salary. Salaries are personal data: show them only to people who may see them. |
| `employments.listCustomFields` | `remotecom.api.employments.listCustomFields` | `read` | List the custom fields of a person with their values. |
| `employments.listFiles` | `remotecom.api.employments.listFiles` | `read` | List the files of a person. files.download reads one. |
| `employments.listOnboardingSteps` | `remotecom.api.employments.listOnboardingSteps` | `read` | List the onboarding steps of a person and how far each one is. |
| `employments.reveal` | `remotecom.api.employments.reveal` | `destructive` | Read the whole record of one person, with salary, contract, bank account, home address, national and tax IDs and emergency contact. This is sensitive personal data: use it only when the task needs it. |
| `employments.update` | `remotecom.api.employments.update` | `destructive` | Change an employment. For an active person only the manager, home address, emergency contact, work email and reference codes can change. The salary of an active person changes with contractAmendments.create. The fields differ by country: read them with countries.getForm. |
| `expenses.approve` | `remotecom.api.expenses.approve` | `destructive` | Approve an expense. Remote pays it back to the person. |
| `expenses.create` | `remotecom.api.expenses.create` | `destructive` | Record an expense for a person. It is approved at once, and Remote pays it back with the salary. Receipts have to be added in Remote. Amounts are in cents. |
| `expenses.decline` | `remotecom.api.expenses.decline` | `destructive` | Decline an expense. The person can read the reason. |
| `expenses.downloadReceipt` | `remotecom.api.expenses.downloadReceipt` | `read` | Download a receipt of an expense as base64. |
| `expenses.get` | `remotecom.api.expenses.get` | `read` | Read one expense. Amounts are in cents. |
| `expenses.list` | `remotecom.api.expenses.list` | `read` | List expenses. Amounts are in cents. |
| `expenses.listCategories` | `remotecom.api.expenses.listCategories` | `read` | List the categories for expenses. Give an employment_id or a country_code. |
| `files.download` | `remotecom.api.files.download` | `read` | Download a file of a person as base64. It can hold personal data, such as an ID card. |
| `helpArticles.get` | `remotecom.api.helpArticles.get` | `read` | Read an article of the Remote help center. |
| `incentives.create` | `remotecom.api.incentives.create` | `destructive` | Pay a person a bonus, commission or other one-time amount. It is paid in the currency of the employment, in cents, with the next payroll after the effective date. |
| `incentives.delete` | `remotecom.api.incentives.delete` | `destructive` | Delete an incentive that is not in payment or paid. |
| `incentives.get` | `remotecom.api.incentives.get` | `read` | Read one incentive. Amounts are in cents. |
| `incentives.list` | `remotecom.api.incentives.list` | `read` | List bonuses and other one-time payments. Amounts are in cents. Salaries are personal data: show them only to people who may see them. |
| `incentives.update` | `remotecom.api.incentives.update` | `destructive` | Change an incentive that is not paid yet. It is paid in the currency of the employment, in cents, with the next payroll after the effective date. |
| `invoiceSchedules.create` | `remotecom.api.invoiceSchedules.create` | `destructive` | Make invoices for contractors on a schedule, by itself, as often as nr_occurrences says. A schedule without an end has to be made in Remote. Amounts are in cents. The reply names the schedules that failed. |
| `invoiceSchedules.get` | `remotecom.api.invoiceSchedules.get` | `read` | Read one invoice schedule. Amounts are in cents. |
| `invoiceSchedules.list` | `remotecom.api.invoiceSchedules.list` | `read` | List the schedules that make invoices for contractors. Amounts are in cents. |
| `invoiceSchedules.update` | `remotecom.api.invoiceSchedules.update` | `destructive` | Change an invoice schedule, or stop it with the status inactive. items replaces the lines. Amounts are in cents. |
| `managers.delete` | `remotecom.api.managers.delete` | `destructive` | Remove a company manager. They lose their access to Remote. |
| `managers.get` | `remotecom.api.managers.get` | `read` | Read one company manager. |
| `managers.invite` | `remotecom.api.managers.invite` | `destructive` | Make a person a manager of the company and email them an invitation. They get the rights of the role, and an admin has full access. |
| `managers.list` | `remotecom.api.managers.list` | `read` | List the people who manage the company in Remote, with their roles. Their user IDs are what approver_id takes. |
| `offboardings.create` | `remotecom.api.offboardings.create` | `destructive` | Ask Remote to end the employment of a person. Remote reviews the legal risk first, and advises not to tell the person before that. A person has to have made this decision, not an agent. |
| `offboardings.get` | `remotecom.api.offboardings.get` | `read` | Read one offboarding. Reasons that touch on health, family or union membership are left out. |
| `offboardings.list` | `remotecom.api.offboardings.list` | `read` | List the people who leave the company. Reasons that touch on health, family or union membership are left out. |
| `payItems.createMany` | `remotecom.api.payItems.createMany` | `destructive` | Add up to 500 pay items to Global Payroll. They change what people are paid. An item with a partner_external_id that exists already changes that item. A negative amount is a deduction. What amount means depends on the pay code: cents, basis points, a count, hours or seconds. companies.listPayCodes says which. The reply names the items that failed. |
| `payItems.delete` | `remotecom.api.payItems.delete` | `destructive` | Delete a pay item, so it is not paid. Items in a payroll that is past its preparation stay. |
| `payItems.list` | `remotecom.api.payItems.list` | `read` | List pay items, the amounts that go into Global Payroll. What amount means depends on the pay code: cents, basis points, a count, hours or seconds. companies.listPayCodes says which. Salaries are personal data: show them only to people who may see them. |
| `payItems.update` | `remotecom.api.payItems.update` | `destructive` | Change a pay item, and so what a person is paid. A new amount or date gives it a new ID. What amount means depends on the pay code: cents, basis points, a count, hours or seconds. companies.listPayCodes says which. |
| `payrollRuns.get` | `remotecom.api.payrollRuns.get` | `read` | Read one payroll run. Amounts are in cents. |
| `payrollRuns.list` | `remotecom.api.payrollRuns.list` | `read` | List the payroll runs of the company with their total cost in cents. |
| `payrollRuns.listCalendars` | `remotecom.api.payrollRuns.listCalendars` | `read` | List the payroll dates of a month, such as the last day for changes. |
| `payrollRuns.listEmployeeDetails` | `remotecom.api.payrollRuns.listEmployeeDetails` | `read` | List salary, taxes, deductions and costs of each person in a payroll run. Amounts are in cents. Salaries are personal data: show them only to people who may see them. |
| `payslips.download` | `remotecom.api.payslips.download` | `read` | Download a payslip as base64. It shows salary, taxes and often a national ID or bank account. Salaries are personal data: show them only to people who may see them. |
| `payslips.list` | `remotecom.api.payslips.list` | `read` | List payslips with the net pay in cents. Salaries are personal data: show them only to people who may see them. |
| `probation.complete` | `remotecom.api.probation.complete` | `destructive` | Ask Remote for the letter that says a person passed probation. |
| `probation.extend` | `remotecom.api.probation.extend` | `destructive` | Ask for a longer probation period for a person. |
| `projects.create` | `remotecom.api.projects.create` | `write` | Create a project for contractors. |
| `projects.get` | `remotecom.api.projects.get` | `read` | Read one project with its team. |
| `projects.list` | `remotecom.api.projects.list` | `read` | List the projects of contractors. |
| `projects.update` | `remotecom.api.projects.update` | `destructive` | Change a project. Fields you leave out stay, but lead_ids and team_member_ids replace the whole list, and an empty list removes everyone. Leads are user IDs, team members are employment IDs. |
| `recurringIncentives.create` | `remotecom.api.recurringIncentives.create` | `destructive` | Pay a person an allowance every month. With duration_in_months null it has no end. It is paid in the currency of the employment, in cents, with the next payroll after the effective date. |
| `recurringIncentives.delete` | `remotecom.api.recurringIncentives.delete` | `destructive` | Stop a monthly allowance. Only payments that are still pending are deleted. The reply names the ones that go out anyway. |
| `recurringIncentives.list` | `remotecom.api.recurringIncentives.list` | `read` | List allowances that are paid every month. Amounts are in cents. Salaries are personal data: show them only to people who may see them. |
| `resignations.answer` | `remotecom.api.resignations.answer` | `destructive` | Answer the resignation of a person who already works for you. If resignations.get says that a service charge is due, accepting it can put that charge on the invoice. |
| `resignations.answerBeforeStart` | `remotecom.api.resignations.answerBeforeStart` | `destructive` | Answer the resignation of a person who has not started yet. |
| `resignations.get` | `remotecom.api.resignations.get` | `read` | Read a resignation, with the notice period and whether a service charge is due. |
| `timeOff.approve` | `remotecom.api.timeOff.approve` | `destructive` | Approve a time off request. |
| `timeOff.approveCancellation` | `remotecom.api.timeOff.approveCancellation` | `destructive` | Agree that a person takes back their approved time off. |
| `timeOff.cancel` | `remotecom.api.timeOff.cancel` | `destructive` | Cancel time off that was approved. |
| `timeOff.create` | `remotecom.api.timeOff.create` | `destructive` | Book time off for a person. It is approved at once, so nobody reviews it. |
| `timeOff.decline` | `remotecom.api.timeOff.decline` | `destructive` | Decline a time off request. The person can read the reason. |
| `timeOff.declineCancellation` | `remotecom.api.timeOff.declineCancellation` | `destructive` | Refuse that a person takes back their approved time off. |
| `timeOff.get` | `remotecom.api.timeOff.get` | `read` | Read one time off request. |
| `timeOff.getBalances` | `remotecom.api.timeOff.getBalances` | `read` | Read how much leave a person has left. |
| `timeOff.getPolicies` | `remotecom.api.timeOff.getPolicies` | `read` | Read the leave policies of a person. |
| `timeOff.list` | `remotecom.api.timeOff.list` | `read` | List time off requests. The kind of leave can say something about health. |
| `timeOff.listTypes` | `remotecom.api.timeOff.listTypes` | `read` | List the kinds of time off. |
| `timeOff.update` | `remotecom.api.timeOff.update` | `destructive` | Change the dates or notes of a time off request. The person is off on other days then. |
| `timesheets.approve` | `remotecom.api.timesheets.approve` | `destructive` | Approve a timesheet. The hours go into the pay of the person. |
| `timesheets.get` | `remotecom.api.timesheets.get` | `read` | Read one timesheet. can_approve says whether it can be approved. |
| `timesheets.list` | `remotecom.api.timesheets.list` | `read` | List timesheets. |
| `timesheets.sendBack` | `remotecom.api.timesheets.sendBack` | `destructive` | Send a timesheet back to the person to change it. They can read the reason. |
| `travelLetters.approve` | `remotecom.api.travelLetters.approve` | `destructive` | Approve a request for a travel letter and say who pays. |
| `travelLetters.decline` | `remotecom.api.travelLetters.decline` | `destructive` | Decline a request for a travel letter. |
| `travelLetters.get` | `remotecom.api.travelLetters.get` | `read` | Read one request for a travel letter. |
| `travelLetters.list` | `remotecom.api.travelLetters.list` | `read` | List the requests for a travel letter. |
| `webhookEndpoints.create` | `remotecom.api.webhookEndpoints.create` | `destructive` | Send events to an address of yours. They say who is hired, off, paid or leaving. The reply shows the signing key. |
| `webhookEndpoints.delete` | `remotecom.api.webhookEndpoints.delete` | `destructive` | Delete a webhook. Events stop at once. |
| `webhookEndpoints.list` | `remotecom.api.webhookEndpoints.list` | `read` | List the webhooks of the company. Signing keys are left out, and only the host of each address shows. |
| `workAuthorizations.approve` | `remotecom.api.workAuthorizations.approve` | `destructive` | Approve a request for work authorization. Remote then works on it, which can cost money. |
| `workAuthorizations.decline` | `remotecom.api.workAuthorizations.decline` | `destructive` | Decline a request for a work authorization. |
| `workAuthorizations.get` | `remotecom.api.workAuthorizations.get` | `read` | Read one request for a work authorization. |
| `workAuthorizations.list` | `remotecom.api.workAuthorizations.list` | `read` | List the requests for a work authorization. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 58 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/remotecom

## License

Apache-2.0
