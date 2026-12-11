# @corsair-dev/sapconcur

Read SAP Concur expense reports, travel requests and reimbursement data, and manage approvals, cash advances, invoices and accounting exports.

## Install

```bash
pnpm add @corsair-dev/sapconcur
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounting.addErpPackage` | `sapconcur.api.accounting.addErpPackage` | `destructive` | Register an ERP integration. After success you can start sending data. |
| `accounting.deleteErpPackage` | `sapconcur.api.accounting.deleteErpPackage` | `destructive` | Unregister an ERP integration. No API calls for this integration will be accepted after unregistering. |
| `accounting.getAccounts` | `sapconcur.api.accounting.getAccounts` | `read` | Get the ERP Account data. SAP Concur requires a bearer token authorized for this resource. |
| `accounting.getCompanyMappingsForErp` | `sapconcur.api.accounting.getCompanyMappingsForErp` | `read` | Retrieve the configuration settings and mappings. |
| `accounting.getErpPackage` | `sapconcur.api.accounting.getErpPackage` | `read` | Get the ERP integration details. |
| `accounting.getErpPackages` | `sapconcur.api.accounting.getErpPackages` | `read` | Get the details of all ERP integrations. |
| `accounting.getLists` | `sapconcur.api.accounting.getLists` | `read` | Get the ERP List names. SAP Concur requires a bearer token authorized for this resource. |
| `accounting.getProcessingErrors` | `sapconcur.api.accounting.getProcessingErrors` | `read` | Retrieve the processing errors for a given request. |
| `accounting.getProcessingStatus` | `sapconcur.api.accounting.getProcessingStatus` | `read` | Retrieve the status of a given request. |
| `accounting.getVendors` | `sapconcur.api.accounting.getVendors` | `read` | Get the ERP Vendor data. SAP Concur requires a bearer token authorized for this resource. |
| `accounting.patchAccounts` | `sapconcur.api.accounting.patchAccounts` | `destructive` | Update or delete the ERP Account data. |
| `accounting.patchLists` | `sapconcur.api.accounting.patchLists` | `destructive` | Update or delete the ERP List names. |
| `accounting.patchVendors` | `sapconcur.api.accounting.patchVendors` | `destructive` | Update or delete the ERP Vendor data. |
| `accounting.updateErpPackage` | `sapconcur.api.accounting.updateErpPackage` | `destructive` | Update the registered ERP integration. |
| `cashAdvances.create` | `sapconcur.api.cashAdvances.create` | `destructive` | Create a Cash Advance. SAP Concur requires a bearer token authorized for this resource. |
| `cashAdvances.get` | `sapconcur.api.cashAdvances.get` | `read` | Get Details of a Cash Advance. SAP Concur requires a bearer token authorized for this resource. |
| `cashAdvances.issue` | `sapconcur.api.cashAdvances.issue` | `destructive` | Issue a Cash Advance. SAP Concur requires a bearer token authorized for this resource. |
| `expenses.delete` | `sapconcur.api.expenses.delete` | `destructive` | Deletes the specified expense on a report specified by the unique report id. |
| `expenses.get` | `sapconcur.api.expenses.get` | `read` | Retrieves the details of the specific expense entry on a report. |
| `expenses.listForReport` | `sapconcur.api.expenses.listForReport` | `read` | Retrieves the expenses that belong to a specific report ID. |
| `expenses.listItemizations` | `sapconcur.api.expenses.listItemizations` | `read` | Retrieves the itemizations that belong to a specific expense ID. |
| `financialTransactions.acknowledge` | `sapconcur.api.financialTransactions.acknowledge` | `destructive` | This API allows a financial system to acknowledge/confirm that it has successfully retrieved one or more financial transactions and will begin to process those transactions. These transactions are then taken out of the ready queue. |
| `financialTransactions.getTransactionDocs` | `sapconcur.api.financialTransactions.getTransactionDocs` | `read` | If docId is not present, the results are paged, page size is 100 by default if limit is not specified. Only one type of transaction can be retrieved at a time - specified by the docType. If paging is occurring, each response contains a URI to retrieve the next page of transactions (if more exist). If systemId is specified, the returned list of queued documents is filtered by systemId. Paging applies. If docId is specified, a single document which matches docId is returned. Paging does not apply. If docId and systemId are specified, a single document whose docId AND systemId match the values is returned. Paging does not apply. If docId is specified and ignoreDocumentStatus is no, a document which has not been retrieved by an ERP system is returned only, i.e document status is READY. If ignoreDocumentStatus is yes, a document is returned regardless of status. |
| `financialTransactions.postErpPaymentConfirmations` | `sapconcur.api.financialTransactions.postErpPaymentConfirmations` | `destructive` | This API allows financial posting results to be sent to Concur. |
| `financialTransactions.postErpPostingConfirmations` | `sapconcur.api.financialTransactions.postErpPostingConfirmations` | `destructive` | This API allows financial posting results to be sent to Concur. |
| `invoicePayments.getExtractedInvoiceList` | `sapconcur.api.invoicePayments.getExtractedInvoiceList` | `read` | An endpoint to get the extracted invoices for payment confirmation.. SAP Concur requires a bearer token authorized for this resource. |
| `invoicePayments.getPaidInvoiceList` | `sapconcur.api.invoicePayments.getPaidInvoiceList` | `destructive` | An endpoint to get the newly paid invoices for payment confirmation and update those invoices with the extracted date.. SAP Concur requires a bearer token authorized for this resource. |
| `invoicePayments.listProviderPayments` | `sapconcur.api.invoicePayments.listProviderPayments` | `read` | Payment Providers can use this API to get details of payments marked to be paid by them. SAP Concur requires a bearer token authorized for this resource. |
| `invoicePayments.updateBulkPayments` | `sapconcur.api.invoicePayments.updateBulkPayments` | `destructive` | Payment Providers can use this API to update the status of payments made by them. SAP Concur requires a bearer token authorized for this resource. |
| `invoicePayments.updatePayment` | `sapconcur.api.invoicePayments.updatePayment` | `destructive` | Payment Providers can use this API to update the status of payments made by them. SAP Concur requires a bearer token authorized for this resource. |
| `invoicePayments.updatePaymentMetadata` | `sapconcur.api.invoicePayments.updatePaymentMetadata` | `destructive` | Payment Providers can use this API to update the ERP Document Number of an invoice.. SAP Concur requires a bearer token authorized for this resource. |
| `invoicePayments.updatePayments` | `sapconcur.api.invoicePayments.updatePayments` | `destructive` | Client ERP can use this API to update the status of payments in concur system. SAP Concur requires a bearer token authorized for this resource. |
| `purchaseRequests.create` | `sapconcur.api.purchaseRequests.create` | `destructive` | Create a Purchase Request based on provided header and line item details. If the request is valid it creates a purchase request and returns back a unique identifier to get the purchase request details. |
| `purchaseRequests.get` | `sapconcur.api.purchaseRequests.get` | `read` | Gets purchase request details. The supported mode is COMPACT, which returns basic info about the purchase request along with any exceptions. |
| `quickExpenses.create` | `sapconcur.api.quickExpenses.create` | `destructive` | This API creates a basic expense with minimal fields. Can be added to expense reports from within SAP Concur. |
| `quickExpenses.createWithImage` | `sapconcur.api.quickExpenses.createWithImage` | `destructive` | This API creates a new quick expense and attaches an image to it, which is provided with multipart/form-data request. |
| `reports.create` | `sapconcur.api.reports.create` | `write` | Create a New Report. Use the identifier assigned by SAP Concur in the documented access context. |
| `reports.delete` | `sapconcur.api.reports.delete` | `destructive` | Deletes a report specified by the unique report id. |
| `reports.get` | `sapconcur.api.reports.get` | `read` | Retrieves the details of the specific report header. |
| `reports.getFormFields` | `sapconcur.api.reports.getFormFields` | `read` | Returns the configured form fields for the specified report. Use this endpoint to retrieve the metadata for each field defined on the report form (labels, control types, data types, access and required flags, etc.). |
| `reports.update` | `sapconcur.api.reports.update` | `destructive` | Updates the attributes of a specific report. |
| `reports.updateSubmitted` | `sapconcur.api.reports.updateSubmitted` | `destructive` | Updates the report header in a submitted expense report. When calling this endpoint only Company JWT authentication is allowed. Since this endpoint supports updating submitted reports and does not require a user and context, only a limited set of fields can be updated through it. |
| `reportWorkflows.approve` | `sapconcur.api.reportWorkflows.approve` | `destructive` | \| Name\|Description\| Endpoint \| \| ---\|---\|-------------\| \|expense.report.read\| Get information about expense reports.\| GET \| \|expense.report.readwrite\|Read and write expense report headers.\| PATCH, POST \| \|expense.report.workflowstatus.write\|Approve or Send Back the Report in the workflow\| PATCH \|. |
| `reportWorkflows.approveAsUser` | `sapconcur.api.reportWorkflows.approveAsUser` | `destructive` | \| Name\|Description\| Endpoint \| \| ---\|---\|-------------\| \|expense.report.read\| Get information about expense reports.\| GET \| \|expense.report.readwrite\|Read and write expense report headers.\| PATCH, POST \| \|expense.report.workflowstatus.write\|Approve or Send Back the Report in the workflow\| PATCH \|. |
| `reportWorkflows.recall` | `sapconcur.api.reportWorkflows.recall` | `destructive` | \| Name\|Description\| Endpoint \| \| ---\|---\|-------------\| \|expense.report.read\| Get information about expense reports.\| GET \| \|expense.report.readwrite\|Read and write expense report headers.\| PATCH, POST \| \|expense.report.workflowstatus.write\|Approve or Send Back the Report in the workflow\| PATCH \|. |
| `reportWorkflows.sendBack` | `sapconcur.api.reportWorkflows.sendBack` | `destructive` | \| Name\|Description\| Endpoint \| \| ---\|---\|-------------\| \|expense.report.read\| Get information about expense reports.\| GET \| \|expense.report.readwrite\|Read and write expense report headers.\| PATCH, POST \| \|expense.report.workflowstatus.write\|Approve or Send Back the Report in the workflow\| PATCH \|. |
| `reportWorkflows.sendBackAsUser` | `sapconcur.api.reportWorkflows.sendBackAsUser` | `destructive` | \| Name\|Description\| Endpoint \| \| ---\|---\|-------------\| \|expense.report.read\| Get information about expense reports.\| GET \| \|expense.report.readwrite\|Read and write expense report headers.\| PATCH, POST \| \|expense.report.workflowstatus.write\|Approve or Send Back the Report in the workflow\| PATCH \|. |
| `reportWorkflows.submit` | `sapconcur.api.reportWorkflows.submit` | `destructive` | * The Approve function advances the specified report to the next step (use the short URL Approve API if the report is in a system step). * The Send Back function sends back the specified report to the report owner. * The Recall function moves the specified report to an unsubmitted state. |
| `travelRequests.create` | `sapconcur.api.travelRequests.create` | `destructive` | Creates a new Request for a traveler. |
| `travelRequests.createAgencyProposal` | `sapconcur.api.travelRequests.createAgencyProposal` | `destructive` | Enables the import of agency proposals into a Request, those proposals will be available in the proposal comparison screen at the traveler level. |
| `travelRequests.createExpectedExpense` | `sapconcur.api.travelRequests.createExpectedExpense` | `destructive` | Creates a new expected expense within an existing Request. |
| `travelRequests.delete` | `sapconcur.api.travelRequests.delete` | `destructive` | Deletes an existing Request. Possible only if a Request can be deleted. |
| `travelRequests.deleteExpectedExpense` | `sapconcur.api.travelRequests.deleteExpectedExpense` | `destructive` | Deletes an expected expense from the Request. Self-booked trip segments (created from the online Concur Travel booking tool) cannot be deleted from a Request, only Concur Travel may perform this action. |
| `travelRequests.get` | `sapconcur.api.travelRequests.get` | `read` | Provides the content of an existing Request, mainly the content of the Request header. |
| `travelRequests.getAgency` | `sapconcur.api.travelRequests.getAgency` | `read` | Provides a high-level description of an given Travel Agency Office. |
| `travelRequests.getAllocation` | `sapconcur.api.travelRequests.getAllocation` | `read` | Provides the details of existing allocations by id within a Request. |
| `travelRequests.getCashAdvance` | `sapconcur.api.travelRequests.getCashAdvance` | `read` | Provides the content of an existing cash advance. |
| `travelRequests.getExpectedExpense` | `sapconcur.api.travelRequests.getExpectedExpense` | `read` | Provides the content of an expected expense. |
| `travelRequests.getParticipants` | `sapconcur.api.travelRequests.getParticipants` | `read` | Get participants for a Budget Request. SAP Concur requires a bearer token authorized for this resource. |
| `travelRequests.list` | `sapconcur.api.travelRequests.list` | `read` | Provides the list of existing Requests. Can be based on the Request owner, the workflow status of the Request and other available parameters. |
| `travelRequests.listAgencyProposals` | `sapconcur.api.travelRequests.listAgencyProposals` | `read` | Provides the list of existing agency proposals within a Request. |
| `travelRequests.listCashAdvances` | `sapconcur.api.travelRequests.listCashAdvances` | `read` | Provides the list of cash advances assigned to an existing Request. |
| `travelRequests.listComments` | `sapconcur.api.travelRequests.listComments` | `read` | Provides the list of comments for an existing Request (information displayed in the commentfield of the Request header). Historization of comments is possible on the Request header. This endpoint will provide all the comments written during the life of the Request. |
| `travelRequests.listExceptions` | `sapconcur.api.travelRequests.listExceptions` | `read` | Provides the list of exceptions linked to an existing Request. All alerts raised within the Request header (exception messages generated via audit rules) will be provided via this endpoint. |
| `travelRequests.listExpectedExpenseComments` | `sapconcur.api.travelRequests.listExpectedExpenseComments` | `read` | Provides the list of comments for an existing expected expense (information displayed in the commentfield of the expected expense). Historization of comments is possible on an expected expense. This endpoint will provide all the comments written within an expected expense during the life of the Request. |
| `travelRequests.listExpectedExpenses` | `sapconcur.api.travelRequests.listExpectedExpenses` | `read` | Provides the list of expected expenses created within a Request with some content of each expected expense. |
| `travelRequests.listUserPolicies` | `sapconcur.api.travelRequests.listUserPolicies` | `read` | Provides the list of existing Request policies active for a given user. |
| `travelRequests.transition` | `sapconcur.api.travelRequests.transition` | `destructive` | Moves an existing Request within the approval workflow. All available workflow actions are displayed in the action parameter. |
| `travelRequests.update` | `sapconcur.api.travelRequests.update` | `destructive` | Updates the content of an existing Request. Update of the following fields is supported : comment, startDate, startTime, endDate, endTime, expensePolicy, name, businessPurpose, mainDestination, travelAgency, and custom fields. Other fields will be ignored. Partial update is supported, you may submit only the fields to update in the body, fields not present in the body will remain unchanged. |
| `travelRequests.updateAllocation` | `sapconcur.api.travelRequests.updateAllocation` | `destructive` | Update the content of an existing Allocation.. SAP Concur requires a bearer token authorized for this resource. |
| `travelRequests.updateExpectedExpense` | `sapconcur.api.travelRequests.updateExpectedExpense` | `destructive` | Updates the content of an expected expense. Partial update is not supported, the full body needs to be provided to update a field. |
| `travelRequests.updateParticipants` | `sapconcur.api.travelRequests.updateParticipants` | `destructive` | Manage participants of a Budget Request. SAP Concur requires a bearer token authorized for this resource. |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/sapconcur

## License

Apache-2.0
