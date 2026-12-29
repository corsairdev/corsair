# @corsair-dev/paychex

Look up workers, pay, checks, taxes, time off and company setup in Paychex Flex, and prepare workers, pay rates and checks for payroll.

## Install

```bash
pnpm add @corsair-dev/paychex
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `checks.addComponent` | `paychex.api.checks.addComponent` | `destructive` | Add an earning or a deduction to a check that has not been processed. The worker is paid with it in the pay period of that check. payAmount and payRate are in US dollars. Each line is paid in one of eight ways: payHours alone (at the default hourly rate of the worker), payHours with payRate, payHours with payRateId, payUnits alone (at the default hourly rate), payUnits with payRate, payUnits with payRateId, payAmount alone (a flat amount), or for salaried people payRateId alone or with payHours and memoed true. memoed true also keeps hours or units beside a payAmount for information only. If the answer gets lost, read the check before you repeat it, and repeat it with the same requestId. |
| `checks.createForCompany` | `paychex.api.checks.createForCompany` | `destructive` | Add checks for several workers to a pay period that has not been processed. It lands in the pay period you name in payPeriodId and is paid on the check date of that period: read payPeriods.get first and show both dates. Amounts are US dollars. Each line is paid in one of eight ways: payHours alone (at the default hourly rate of the worker), payHours with payRate, payHours with payRateId, payUnits alone (at the default hourly rate), payUnits with payRate, payUnits with payRateId, payAmount alone (a flat amount), or for salaried people payRateId alone or with payHours and memoed true. memoed true also keeps hours or units beside a payAmount for information only. If the answer gets lost, read checks.listForWorker for that pay period before you repeat it, and repeat it with the same requestId, or the worker can be paid twice. Give each a checkCorrelationId: some can fail while others are added. Up to 100 checks, all for one pay period. |
| `checks.createForWorker` | `paychex.api.checks.createForWorker` | `destructive` | Add a check for a worker to a pay period that has not been processed. It lands in the pay period you name in payPeriodId and is paid on the check date of that period: read payPeriods.get first and show both dates. Amounts are US dollars. Each line is paid in one of eight ways: payHours alone (at the default hourly rate of the worker), payHours with payRate, payHours with payRateId, payUnits alone (at the default hourly rate), payUnits with payRate, payUnits with payRateId, payAmount alone (a flat amount), or for salaried people payRateId alone or with payHours and memoed true. memoed true also keeps hours or units beside a payAmount for information only. If the answer gets lost, read checks.listForWorker for that pay period before you repeat it, and repeat it with the same requestId, or the worker can be paid twice. |
| `checks.delete` | `paychex.api.checks.delete` | `destructive` | Remove a check of a worker that has not been processed. The worker is not paid with it. |
| `checks.deleteAllFromApp` | `paychex.api.checks.deleteAllFromApp` | `destructive` | Remove every check this app added to a pay period that has not been processed, for all workers. That includes the checks other tools added with the same app. Read checks.listForCompany with processed false and filterbyuserid true first, and show what goes. Paychex picks the checks when this runs, so one that was added after you looked goes too. |
| `checks.get` | `paychex.api.checks.get` | `read` | Read one check of a worker with earnings, deductions and taxes. processed has to match its pay period. Amounts are in US dollars. The reply holds personal data: repeat only what was asked for. |
| `checks.listForCompany` | `paychex.api.checks.listForCompany` | `read` | List the checks of a company in one pay period. processed has to match the period: Paychex answers in another form once it has processed one. Only processed checks come in pages, with offset and limit. filterbyuserid true shows only the checks this app added. Amounts are in US dollars. The reply holds personal data: repeat only what was asked for. |
| `checks.listForWorker` | `paychex.api.checks.listForWorker` | `read` | List the checks of a worker in one pay period. processed has to match the period: Paychex answers in another form once it has processed one. Amounts are in US dollars. The reply holds personal data: repeat only what was asked for. |
| `checks.removeComponent` | `paychex.api.checks.removeComponent` | `destructive` | Remove an earning or a deduction from a check that has not been processed. |
| `checks.updateComponent` | `paychex.api.checks.updateComponent` | `destructive` | Change an earning or a deduction on a check that has not been processed. payAmount and payRate are in US dollars. To change the pay, give the whole new way. Each line is paid in one of eight ways: payHours alone (at the default hourly rate of the worker), payHours with payRate, payHours with payRateId, payUnits alone (at the default hourly rate), payUnits with payRate, payUnits with payRateId, payAmount alone (a flat amount), or for salaried people payRateId alone or with payHours and memoed true. memoed true also keeps hours or units beside a payAmount for information only. |
| `communications.create` | `paychex.api.communications.create` | `destructive` | Add an address, phone number or email address to a worker. Pay papers can go to a mailing address, and the home address can change which taxes apply. |
| `communications.delete` | `paychex.api.communications.delete` | `destructive` | Remove a phone number or email address of a worker. A street address or PO box cannot be removed. |
| `communications.get` | `paychex.api.communications.get` | `read` | Read one address, phone number or email address of a worker. The reply holds personal data: repeat only what was asked for. |
| `communications.list` | `paychex.api.communications.list` | `read` | List the addresses, phone numbers and email addresses of a worker. The reply holds personal data: repeat only what was asked for. |
| `communications.update` | `paychex.api.communications.update` | `destructive` | Change an address, phone number or email address of a worker. Pay papers can go to a mailing address, and the home address can change which taxes apply. |
| `companies.get` | `paychex.api.companies.get` | `read` | Read one company with address, contacts and tax ID. includelineage adds the companies it came from and those it became. Tax IDs come back as their last 4 digits. |
| `companies.list` | `paychex.api.companies.list` | `read` | List the companies this app can reach, with their IDs. Every other call starts from one of these. Give offset and limit to read them in pages: metadata.pagination.itemCount is the number of all. |
| `companies.listContactTypes` | `paychex.api.companies.listContactTypes` | `read` | List the kinds of contact and relationship a worker can have, with the IDs contacts.create needs. |
| `companies.listDocumentCategories` | `paychex.api.companies.listDocumentCategories` | `read` | List the document categories, with the IDs documents.upload needs. |
| `companies.listEmploymentTypes` | `paychex.api.companies.listEmploymentTypes` | `read` | List the employment types the company made itself. |
| `companies.listStateTaxes` | `paychex.api.companies.listStateTaxes` | `read` | List the states in which the company withholds income tax. |
| `companyPayComponents.get` | `paychex.api.companyPayComponents.get` | `read` | Read one pay component of the company. asof shows it as it was on a date. |
| `companyPayComponents.list` | `paychex.api.companyPayComponents.list` | `read` | List the earnings, deductions and other pay components the company has set up. Checks and workers use their componentId. asof shows it as it was on a date. |
| `companyPayComponents.listCalculationBases` | `paychex.api.companyPayComponents.listCalculationBases` | `read` | List what a percentage or a rate can be calculated from. |
| `contacts.create` | `paychex.api.contacts.create` | `write` | Add contacts to a worker, each a person or an organization with a phone number, address or email address. One contact of each type is primary: a new primary one replaces the old one. |
| `contacts.delete` | `paychex.api.contacts.delete` | `destructive` | Delete a contact of a worker. |
| `contacts.get` | `paychex.api.contacts.get` | `read` | Read one contact of a worker. The reply holds personal data: repeat only what was asked for. |
| `contacts.list` | `paychex.api.contacts.list` | `read` | List the emergency and other contacts of a worker. The reply holds personal data: repeat only what was asked for. |
| `contacts.update` | `paychex.api.contacts.update` | `write` | Change a contact of a worker. |
| `customFieldCategories.create` | `paychex.api.customFieldCategories.create` | `write` | Add a category for custom fields. |
| `customFieldCategories.delete` | `paychex.api.customFieldCategories.delete` | `destructive` | Delete a category of custom fields. |
| `customFieldCategories.get` | `paychex.api.customFieldCategories.get` | `read` | Read one category of custom fields. |
| `customFieldCategories.list` | `paychex.api.customFieldCategories.list` | `read` | List the categories that group custom fields. |
| `customFieldCategories.update` | `paychex.api.customFieldCategories.update` | `write` | Rename a category of custom fields. |
| `customFields.create` | `paychex.api.customFields.create` | `write` | Add a field to worker records. checkStub prints it on the pay stub. |
| `customFields.delete` | `paychex.api.customFields.delete` | `destructive` | Delete a field of worker records. |
| `customFields.get` | `paychex.api.customFields.get` | `read` | Read one field the company added. |
| `customFields.list` | `paychex.api.customFields.list` | `read` | List the fields the company added to worker records. |
| `customFields.update` | `paychex.api.customFields.update` | `write` | Change a field of worker records. |
| `directDeposits.create` | `paychex.api.directDeposits.create` | `destructive` | Send pay of a worker to one more bank account. Real wages go there on coming checks. Confirm the numbers with the person first: a request to change bank details is a common fraud. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. REMAINDER takes what is left. |
| `directDeposits.delete` | `paychex.api.directDeposits.delete` | `destructive` | Stop paying a worker into one bank account. Read directDeposits.list first: the share of this account has to go to another one. |
| `directDeposits.get` | `paychex.api.directDeposits.get` | `read` | Read one bank account of a worker. Account and routing numbers come back as their last 4 digits. The reply holds personal data: repeat only what was asked for. |
| `directDeposits.list` | `paychex.api.directDeposits.list` | `read` | List the bank accounts the pay of a worker goes to, and how it is split. Account and routing numbers come back as their last 4 digits. The reply holds personal data: repeat only what was asked for. |
| `directDeposits.update` | `paychex.api.directDeposits.update` | `destructive` | Change the share of pay that goes to one bank account of a worker. Real wages follow it. The account itself cannot be changed: add the new one and delete the old one. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. To change the value, give it with its type, so that dollars cannot be read as percent. |
| `directDeposits.updateMany` | `paychex.api.directDeposits.updateMany` | `destructive` | Change how the pay of a worker is split over several bank accounts in one call, or swap their priority. Real wages follow it on coming checks. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. To change the value, give it with its type, so that dollars cannot be read as percent. |
| `documents.delete` | `paychex.api.documents.delete` | `destructive` | Delete a document of a worker. |
| `documents.download` | `paychex.api.documents.download` | `read` | Download a document of a worker. Such documents are often private: pass on only what was asked for. The file comes back as it is. Nothing in it is masked, so it can hold full tax IDs and bank account numbers. |
| `documents.list` | `paychex.api.documents.list` | `read` | List the documents of a worker with name, category and whether the worker can see them. The reply holds personal data: repeat only what was asked for. |
| `documents.upload` | `paychex.api.documents.upload` | `destructive` | Add a document, up to 20 MB, to an active or terminated worker. With workerVisible true the worker can open it. |
| `federalTax.get` | `paychex.api.federalTax.get` | `read` | Read the W-4 settings of a worker. The reply holds personal data: repeat only what was asked for. |
| `federalTax.update` | `paychex.api.federalTax.update` | `destructive` | Change the W-4 settings of a worker. The tax withheld from coming checks changes. Amounts are in US dollars. The values have to come from a W-4 the worker signed. taxesWithheld false stops the withholding. An override amount cannot be combined with an extra amount or a percentage, and entering one kind removes what was saved of the other. |
| `jobs.create` | `paychex.api.jobs.create` | `write` | Add a job that hours and pay can be booked to. When the company splits job numbers into segments, jobs.getSegments has their number and length. |
| `jobs.get` | `paychex.api.jobs.get` | `read` | Read one job. |
| `jobs.getSegments` | `paychex.api.jobs.getSegments` | `read` | Read how the company builds its job numbers. Only for companies that split them into segments. |
| `jobs.list` | `paychex.api.jobs.list` | `read` | List the jobs of a company, which hours and pay can be booked to. asof shows it as it was on a date. |
| `jobs.update` | `paychex.api.jobs.update` | `write` | Change the name, number or dates of a job. |
| `jobTitles.get` | `paychex.api.jobTitles.get` | `read` | Read one job title. |
| `jobTitles.list` | `paychex.api.jobTitles.list` | `read` | List the job titles of a company. |
| `laborAssignments.get` | `paychex.api.laborAssignments.get` | `read` | Read one labor assignment. |
| `laborAssignments.list` | `paychex.api.laborAssignments.list` | `read` | List the labor assignments of a company. asof shows it as it was on a date. |
| `locations.get` | `paychex.api.locations.get` | `read` | Read one location. |
| `locations.list` | `paychex.api.locations.list` | `read` | List the locations of a company. asof shows it as it was on a date. |
| `organizations.get` | `paychex.api.organizations.get` | `read` | Read one organization unit. |
| `organizations.list` | `paychex.api.organizations.list` | `read` | List the organization units of a company, such as departments. asof shows it as it was on a date. |
| `payPeriods.get` | `paychex.api.payPeriods.get` | `read` | Read the dates, check date and status of one pay period. |
| `payPeriods.list` | `paychex.api.payPeriods.list` | `read` | List pay periods with their dates, check date and status. A check can only be added to one that has not been processed. Give from and to together. |
| `payPeriods.listFrequencies` | `paychex.api.payPeriods.listFrequencies` | `read` | List how often workers can be paid, such as weekly. |
| `payRates.create` | `paychex.api.payRates.create` | `destructive` | Add a pay rate for a worker. The worker is paid with it from its start date. amount is in US dollars, for the period that rateType names. |
| `payRates.delete` | `paychex.api.payRates.delete` | `destructive` | Remove a pay rate from a worker. |
| `payRates.get` | `paychex.api.payRates.get` | `read` | Read one pay rate of a worker, in US dollars. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for. |
| `payRates.getCompensation` | `paychex.api.payRates.getCompensation` | `read` | Read how a worker is paid in one call: rates and pay standards. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for. |
| `payRates.getStandards` | `paychex.api.payRates.getStandards` | `read` | Read how often a worker is paid and with which standard hours. |
| `payRates.list` | `paychex.api.payRates.list` | `read` | List the pay rates of a worker: hourly, daily or salary, in US dollars. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for. |
| `payRates.update` | `paychex.api.payRates.update` | `destructive` | Change what a worker is paid. amount is in US dollars, for the period that rateType names. |
| `stateTaxes.list` | `paychex.api.stateTaxes.list` | `read` | List the state tax settings of a worker: the share of the pay taxed in each state, the state of residence, and the workerTaxId that stateTaxes.update needs. The reply holds personal data: repeat only what was asked for. |
| `stateTaxes.update` | `paychex.api.stateTaxes.update` | `destructive` | Change the state income tax settings of a worker: add states, change saved ones, or both in one call. The tax withheld from coming checks changes. Read stateTaxes.list first. After the change the shares of all states have to add up to 100 and one state is the residence, or Paychex refuses it, so send every share that moves in the same call, such as add OH with 30 and change MI from 100 to 70. A new state starts with its allowances at 0, which a second call can change. |
| `workerCustomFields.create` | `paychex.api.workerCustomFields.create` | `write` | Set a custom field on a worker. |
| `workerCustomFields.delete` | `paychex.api.workerCustomFields.delete` | `destructive` | Remove a custom field value from a worker. |
| `workerCustomFields.get` | `paychex.api.workerCustomFields.get` | `read` | Read one custom field value of a worker. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for. |
| `workerCustomFields.list` | `paychex.api.workerCustomFields.list` | `read` | List the values of custom fields on a worker. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for. |
| `workerCustomFields.update` | `paychex.api.workerCustomFields.update` | `write` | Change a custom field value of a worker. |
| `workerPayComponents.create` | `paychex.api.workerPayComponents.create` | `destructive` | Add a repeating deduction or addition to an active worker. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. It counts from startDate to endDate, on the checks that its frequency and check limit cover, so read payPeriods.list and tell the person the first pay period. |
| `workerPayComponents.delete` | `paychex.api.workerPayComponents.delete` | `destructive` | Remove a repeating deduction or addition from a worker. Coming checks no longer have it. |
| `workerPayComponents.get` | `paychex.api.workerPayComponents.get` | `read` | Read one repeating deduction or addition of a worker. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for. |
| `workerPayComponents.list` | `paychex.api.workerPayComponents.list` | `read` | List the repeating deductions and additions of a worker, such as union dues. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. asof shows it as it was on a date. The reply holds personal data: repeat only what was asked for. |
| `workerPayComponents.update` | `paychex.api.workerPayComponents.update` | `destructive` | Change a repeating deduction or addition of a worker. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. To change the value, give it with its type, so that dollars cannot be read as percent. It counts from startDate to endDate, on the checks that its frequency and check limit cover, so read payPeriods.list and tell the person the first pay period. |
| `workerPayComponents.updateMany` | `paychex.api.workerPayComponents.updateMany` | `destructive` | Change several repeating deductions or additions of one worker in one call. value is US dollars for FLAT_DOLLAR_AMOUNT and percent for PERCENTAGE, where 5 is 5 %. To change the value, give it with its type, so that dollars cannot be read as percent. Each counts on coming checks within its dates, frequency and check limit. |
| `workers.create` | `paychex.api.workers.create` | `destructive` | Add one or more workers as IN_PROGRESS. Paychex contacts each new person by itself: when communications has an EMAIL (BUSINESS first, then PERSONAL) or else a BUSINESS MOBILE_PHONE, it sends an invitation there to finish onboarding in Flex. Tell the approver who gets one, or leave those out and nobody is contacted. New workers are not paid until all their details are complete. Give each a workerCorrelationId when you add several: some can fail while others are added. |
| `workers.deleteInProgress` | `paychex.api.workers.deleteInProgress` | `destructive` | Delete a worker who is still in progress. Active workers cannot be deleted. |
| `workers.get` | `paychex.api.workers.get` | `read` | Read one worker: name, birth date, status, job, supervisor and contact details. The tax ID comes back as its last 4 digits. The reply holds personal data: repeat only what was asked for. |
| `workers.getI9Status` | `paychex.api.workers.getI9Status` | `read` | Read whether the I-9 form of a worker is done. The reply holds personal data: repeat only what was asked for. |
| `workers.list` | `paychex.api.workers.list` | `read` | List the workers of a company. A large company can take too long in one call, so give offset and limit: 100 a page is what Paychex recommends, and metadata.pagination.itemCount is the number of all. Or find workers by one kind of filter: name with the last 4 digits of the tax ID, the days the record was made (from and to), employee ID, location or status. Paychex takes no other mix, and no filter beside offset and limit. The reply holds personal data: repeat only what was asked for. |
| `workers.listAssignmentDistributions` | `paychex.api.workers.listAssignmentDistributions` | `read` | List how the pay of a worker is spread over labor assignments and jobs. |
| `workers.listStatuses` | `paychex.api.workers.listStatuses` | `read` | List the past, present and future statuses of a worker. A reason can say that someone is on medical or disability leave. The reply holds personal data: repeat only what was asked for. |
| `workers.listTimeOff` | `paychex.api.workers.listTimeOff` | `read` | List the time off balances of a worker, one for each kind of leave, which can include sick leave. The reply holds personal data: repeat only what was asked for. |
| `workers.setStatus` | `paychex.api.workers.setStatus` | `destructive` | Change the status of a worker, such as TERMINATED or ACTIVE, from a date. Someone who is terminated is no longer paid in regular payrolls. A supervisor cannot be terminated. Their direct deposits end unless keepDirectDeposits is true. The status counts from effectiveDate on. |
| `workers.update` | `paychex.api.workers.update` | `destructive` | Change the record of a worker, such as name, job or supervisor. The tax ID of an active worker cannot be changed. Use workers.setStatus for the status. |
| `workerStatuses.get` | `paychex.api.workerStatuses.get` | `read` | Read one worker status. |
| `workerStatuses.list` | `paychex.api.workerStatuses.list` | `read` | List the statuses and reasons a worker can have. workers.setStatus needs an ID from here. |

## Auth

The API key and the secret of an app you create in Paychex Flex under Company Settings, Integrated Apps.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/paychex

## License

Apache-2.0
