# @corsair-dev/payfit

Read PayFit payroll and contract data, manage absences and collaborators, and receive signed payroll events.

## Install

```bash
pnpm add @corsair-dev/payfit
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `absences.create` | `payfit.api.absences.create` | `destructive` | Creates a validated absence for a collaborator in a company and returns the new absence ID.  **Required scopes**: *time:write*. |
| `absences.delete` | `payfit.api.absences.delete` | `destructive` | Cancels an existing absence in a company.  **Required scopes**: *time:write*. |
| `absences.list` | `payfit.api.absences.list` | `read` | Returns the absences in a company. This list is paginated. The output can be filtered given some fields like contractId. By default, only approved absences are returned, but this can be changed by setting `status` filter.  **Required scopes**: *time:read*. |
| `accounting.list` | `payfit.api.accounting.list` | `read` | Only available for FR. Returns accounting data of the company for a given month. For French companies, the data returned is the same than the one in the automatic accounting exports, so the company accounting exports have to be configured properly in order to get details by analytical code, and by employee.  **Required scopes**: *accounting:read*. |
| `billingDeclarations.create` | `payfit.api.billingDeclarations.create` | `destructive` | Create declaration on a partner company for billing. (Only for partners)  **Required scopes**: None. |
| `collaborators.create` | `payfit.api.collaborators.create` | `destructive` | Create a collaborator and return its ID. The created collaborator won't have a contract, and therefore won't appear in the collaborators list in the PayFit app. In order to create a contract, use the create contract endpoint.  **Required scopes**: *collaborators:write*. |
| `collaborators.get` | `payfit.api.collaborators.get` | `read` | Returns the collaborator by ID.  **Required scopes**: *collaborators:read*. |
| `collaborators.list` | `payfit.api.collaborators.list` | `read` | Returns the collaborators of the company. This list is paginated. The output can be filtered given some fields. ⚠️ Pay attention that only collaborators with a working agreement will be returned.  **Required scopes**: *collaborators:read*. |
| `companies.get` | `payfit.api.companies.get` | `read` | Returns the basic information of the company.  **Required scopes**: None. |
| `companies.getFrench` | `payfit.api.companies.getFrench` | `read` | Returns the basic information of the company with french specific data.  **Required scopes**: None. |
| `contracts.create` | `payfit.api.contracts.create` | `destructive` | Create a basic contract on a collaborator and return its ID. Important notes: 1. **Contract completion**: the created contract won't be finalized, and the employee won't be available for payroll while their information is not set by an admin in the PayFit app. 2. **Multiple Contracts**: While it is technically possible to create multiple contracts for an employee, it is strongly recommended to avoid this during the initialization phase. It will be difficult for the HR manager to identify which contract needs to be updated. We encourage implementing a control to prevent initializing a new contract if one is already in progress. If your use case requires multiple contracts, proceed with caution and ensure proper identification and management. 3. **Country availability**: Currently, this functionality is only available for France. It will be made available for Spain and the United Kingdom in the future.  **Required scopes**: *collaborators:contracts:write*. |
| `contracts.get` | `payfit.api.contracts.get` | `read` | Returns a contract information by ID.  **Required scopes**: *contracts:read*. |
| `contracts.getFrench` | `payfit.api.contracts.getFrench` | `read` | Returns a contract information by ID with french specific data.  **Required scopes**: *contracts:read*. |
| `contracts.list` | `payfit.api.contracts.list` | `read` | Returns all Contracts. This list is paginated.  **Required scopes**: *contracts:read*. |
| `contracts.listFrench` | `payfit.api.contracts.listFrench` | `read` | Returns all Contracts with french specific data. This list is paginated.  **Required scopes**: *contracts:read*. |
| `contractTime.list` | `payfit.api.contractTime.list` | `read` | Returns the worked time for every contract for the given pay period. This list is paginated.  **Required scopes**: *time:read*. |
| `healthInsurance.regularize` | `payfit.api.healthInsurance.regularize` | `destructive` | In case an affiliation was applied too late in PayFit, a regularization can be requested. Note: this endpoint is only available for PayFit partners  **Required scopes**: *health-insurance:write*. |
| `healthInsurance.updateAffiliation` | `payfit.api.healthInsurance.updateAffiliation` | `destructive` | Allows the affiliation of an health insurance to an employee contract.  **Required scopes**: *health-insurance:write*. |
| `healthInsuranceContracts.list` | `payfit.api.healthInsuranceContracts.list` | `read` | Returns all Health Insurance contracts.  **Required scopes**: *health-insurance:read*. |
| `incomeTaxDocuments.list` | `payfit.api.incomeTaxDocuments.list` | `read` | Returns all the documents related to income taxes (P45, P60, P11D). This endpoint should only be used for UK companies.  **Required scopes**: *contracts:payslips:read*. |
| `mealVouchers.list` | `payfit.api.mealVouchers.list` | `read` | Returns all Collaborators Meal Vouchers for a given month. Only available for french companies.  **Required scopes**: *collaborators:meal-vouchers:read*. |
| `netPay.get` | `payfit.api.netPay.get` | `read` | Returns the sum of available current payslip preview net pay values for the collaborator's active contracts in the company's open pay period. Values from other periods are excluded. Missing values contribute zero. A valid value of zero is returned as zero. Past or definitive payslips are not used. Supported countries are France, Spain and Great Britain. Currency is derived from the country. Preview amounts reflect values at the time of the request and may change before payroll is finalized.  **Required scopes**: *contracts:compensation:read*. |
| `payrollStatus.get` | `payfit.api.payrollStatus.get` | `read` | Returns the payroll status on a given pay period.  **Required scopes**: None. |
| `payslips.list` | `payfit.api.payslips.list` | `read` | Returns all the payslips of a collaborator by ID.  **Required scopes**: *contracts:payslips:read*. |
| `pensionDocuments.list` | `payfit.api.pensionDocuments.list` | `read` | Returns the all documents related to auto enrolment. This endpoint should only be used for UK companies.  **Required scopes**: *pension:read*. |
| `providentFund.updateAffiliation` | `payfit.api.providentFund.updateAffiliation` | `destructive` | Allows the affiliation of a provident fund to an employee contract.  **Required scopes**: *health-insurance:write*. |
| `providentFundContracts.list` | `payfit.api.providentFundContracts.list` | `read` | Returns all Provident Fund contracts.  **Required scopes**: *health-insurance:read*. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 3 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/payfit

## License

Apache-2.0
