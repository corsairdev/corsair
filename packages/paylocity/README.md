# @corsair-dev/paylocity

Manage Paylocity WebLink employee records, deductions, taxes and payroll data.

## Install

```bash
pnpm add @corsair-dev/paylocity
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `additionalRates.upsert` | `paylocity.api.additionalRates.upsert` | `destructive` | Sends new or updated employee additional rates information directly to Paylocity Payroll/HR solution. |
| `benefitSetup.upsert` | `paylocity.api.benefitSetup.upsert` | `destructive` | Sends new or updated employee benefit setup information directly to Paylocity Payroll/HR solution. |
| `companyCodes.list` | `paylocity.api.companyCodes.list` | `read` | Get All Company Codes for the selected company and resource. |
| `companySchemas.get` | `paylocity.api.companySchemas.get` | `read` | The company-specific Open API endpoint allows the client to GET an Open API document for the Paylocity API that is customized with company-specific resource schemas. These customized resource schemas define certain properties as enumerations of pre-defined values that correspond to the company's setup with Paylocity Payroll/HR solution. The customized schemas also indicate which properties are required by the company within Paylocity Payroll/HR solution. To learn more about Open API, click here. |
| `customFields.list` | `paylocity.api.customFields.list` | `read` | > :construction: IMPORTANT! > If your company is using the Unlimited Custom Fields platform, DO NOT USE THIS WEB LINK ENDPOINT. Instead, please follow the bulk upload process described in PEAK article PCTY-148055 **Summary Description** Get All Custom Fields for the selected company. |
| `deductions.delete` | `paylocity.api.deductions.delete` | `destructive` | Delete Deduction API deletes an incorrect deduction from Paylocity Payroll/HR solution. |
| `deductions.list` | `paylocity.api.deductions.list` | `read` | Get All Deductions returns all deductions for the selected employee. |
| `deductions.listByCode` | `paylocity.api.deductions.listByCode` | `read` | Get Deduction for Deduction Code returns records for a specific deduction for the selected employee. |
| `deductions.upsert` | `paylocity.api.deductions.upsert` | `destructive` | Upsert Deduction API sends new or updated employee deduction information directly to Paylocity Payroll/HR solution. |
| `directDeposits.list` | `paylocity.api.directDeposits.list` | `read` | Get All Direct Deposit returns main direct deposit and all additional direct deposits for the selected employee. |
| `earnings.delete` | `paylocity.api.earnings.delete` | `destructive` | Delete Earning by Earning Code and Start Date. |
| `earnings.get` | `paylocity.api.earnings.get` | `read` | Get Earnings returns the single earning with the provided earning code and start date for the selected employee. |
| `earnings.list` | `paylocity.api.earnings.list` | `read` | Get All Earnings returns all earnings for the selected employee. |
| `earnings.listByCode` | `paylocity.api.earnings.listByCode` | `read` | Get Earnings returns all earnings with the provided earning code for the selected employee. |
| `earnings.upsert` | `paylocity.api.earnings.upsert` | `destructive` | Upsert Earning API sends new or updated employee earnings information directly to Paylocity Payroll/HR solution. |
| `emergencyContacts.upsert` | `paylocity.api.emergencyContacts.upsert` | `destructive` | Sends new or updated employee emergency contacts directly to Paylocity Payroll/HR solution. |
| `employees.create` | `paylocity.api.employees.create` | `destructive` | Create New Employee API sends new employee data directly to Paylocity Payroll/HR solution. Companies who use the New Hire Template in Paylocity Payroll/HR solution may require additional fields when hiring employees. New Employee API Requests will honor these required fields. |
| `employees.get` | `paylocity.api.employees.get` | `read` | Get Employee API will return employee data currently available in Paylocity Payroll/HR solution. |
| `employees.list` | `paylocity.api.employees.list` | `read` | Get All Employees API will return employee data currently available in Paylocity Payroll/HR solution. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it. |
| `employees.searchStatuses` | `paylocity.api.employees.searchStatuses` | `write` | > 🚧 Beta Phase > > This resource is in closed beta. Paylocity Technology Partners interested may contact the marketplace team to explore early adopter opportunities at marketplaceapisupport@paylocity.com **Summary Description** Performs a employee status search for the specified company according to the search parameters passed in the request body. |
| `employees.update` | `paylocity.api.employees.update` | `destructive` | Update Employee API will update existing employee data in WebPay. |
| `localTaxes.create` | `paylocity.api.localTaxes.create` | `destructive` | Sends new employee local tax information directly to Paylocity Payroll/HR solution. |
| `localTaxes.delete` | `paylocity.api.localTaxes.delete` | `destructive` | Delete local tax by tax code. |
| `localTaxes.get` | `paylocity.api.localTaxes.get` | `read` | Returns all local taxes with the provided tax code for the selected employee. |
| `localTaxes.list` | `paylocity.api.localTaxes.list` | `read` | Returns all local taxes for the selected employee. |
| `localTaxes.update` | `paylocity.api.localTaxes.update` | `destructive` | Update Local Tax sends updated local tax code information for the selected employee. |
| `onboardingEmployees.create` | `paylocity.api.onboardingEmployees.create` | `destructive` | Onboarding API sends employee data into Paylocity Onboarding to help ensure an easy and accurate hiring process for subsequent completion into Paylocity Payroll/HR solution. |
| `payRates.search` | `paylocity.api.payRates.search` | `write` | > 🚧 Beta Phase > > This resource is in closed beta. Paylocity Technology Partners interested may contact the marketplace team to explore early adopter opportunities at marketplaceapisupport@paylocity.com **Summary Description** Performs a pay rates search for the specified company according to the search parameters passed in the request body. |
| `payStatements.listDetailsByCheckDate` | `paylocity.api.payStatements.listDetailsByCheckDate` | `read` | Get pay statement details API will return employee pay statement detail data currently available in Paylocity Payroll/HR solution for the specified year and check date. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it. |
| `payStatements.listDetailsByYear` | `paylocity.api.payStatements.listDetailsByYear` | `read` | Get pay statement details API will return employee pay statement details data currently available in Paylocity Payroll/HR solution for the specified year. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it. |
| `payStatements.listSummariesByCheckDate` | `paylocity.api.payStatements.listSummariesByCheckDate` | `read` | Get pay statement summary API will return employee pay statement summary data currently available in Paylocity Payroll/HR solution for the specified year and check date. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it. |
| `payStatements.listSummariesByYear` | `paylocity.api.payStatements.listSummariesByYear` | `read` | Get pay statement summary API will return employee pay statement summary data currently available in Paylocity Payroll/HR solution for the specified year. Use pagenumber and pagesize to page through results. totalCount comes from X-Pcty-Total-Count when Paylocity returns it. |
| `sensitiveData.get` | `paylocity.api.sensitiveData.get` | `read` | Gets employee sensitive data information directly from Paylocity Payroll/HR solution. |
| `sensitiveData.upsert` | `paylocity.api.sensitiveData.upsert` | `destructive` | Sends new or updated employee sensitive data information directly to Paylocity Payroll/HR solution. |
| `stagedEmployees.create` | `paylocity.api.stagedEmployees.create` | `destructive` | Create New Employee in Web Link will send partially completed or potentially erroneous new hire record to Web Link, where it can be corrected and completed by company administrator or authorized Paylocity Service Bureau employee. |
| `stateTaxes.upsertNonPrimary` | `paylocity.api.stateTaxes.upsertNonPrimary` | `destructive` | Sends new or updated employee non-primary state tax information directly to Paylocity Payroll/HR solution. |
| `stateTaxes.upsertPrimary` | `paylocity.api.stateTaxes.upsertPrimary` | `destructive` | Sends new or updated employee primary state tax information directly to Paylocity Payroll/HR solution. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/paylocity

## License

Apache-2.0
