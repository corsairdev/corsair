# @corsair-dev/zohoexpense

Zoho Expense v1 expenses, reports, receipts, trips, advances, and organization settings.

## Install

```bash
pnpm add @corsair-dev/zohoexpense
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `advances.addAttachment` | `zohoexpense.api.advances.addAttachment` | `write` | Upload attachments and link them to an advance payment. Allowed file extensions: gif, png, jpeg, jpg, bmp, webp, pdf, xls, xlsx, doc, docx, xml, csv, txt, tif, tiff, msg, eml, dwg, ai, eps, ppt, pptx, odt, ods, odf, rtf, json, zip, rar, 7z, key, numbers, pages, dst, asice. Max size 10240 KB. Max 20 files. |
| `advances.addComment` | `zohoexpense.api.advances.addComment` | `write` | Add a comment to an advance payment. |
| `advances.approve` | `zohoexpense.api.advances.approve` | `destructive` | Approve a submitted advance payment. |
| `advances.attachments.delete` | `zohoexpense.api.advances.attachments.delete` | `destructive` | Remove a file attached to an advance payment. |
| `advances.comments.delete` | `zohoexpense.api.advances.comments.delete` | `destructive` | Delete an existing comment on an advance payment. |
| `advances.create` | `zohoexpense.api.advances.create` | `write` | Create a new advance payment for an employee. The <code>currency_id</code>, <code>amount</code>, <code>date</code>, and <code>user_id</code> fields are required. |
| `advances.delete` | `zohoexpense.api.advances.delete` | `destructive` | Delete an existing advance payment. |
| `advances.get` | `zohoexpense.api.advances.get` | `read` | Retrieve the details of an existing advance payment. |
| `advances.getAttachment` | `zohoexpense.api.advances.getAttachment` | `read` | Download a file attached to an advance payment. |
| `advances.list` | `zohoexpense.api.advances.list` | `read` | List all advance payments for the organization. |
| `advances.recall` | `zohoexpense.api.advances.recall` | `write` | Recall a previously submitted advance payment. |
| `advances.reject` | `zohoexpense.api.advances.reject` | `destructive` | Reject a submitted advance payment. |
| `advances.submit` | `zohoexpense.api.advances.submit` | `destructive` | Submit a draft advance payment to the approver. |
| `advances.update` | `zohoexpense.api.advances.update` | `write` | Update the details of an existing advance payment. Only draft advances can be edited. |
| `advances.void` | `zohoexpense.api.advances.void` | `destructive` | Mark an advance payment as fully returned and record the refund details. The returned <code>date</code> is required. |
| `categories.create` | `zohoexpense.api.categories.create` | `write` | Create a new expense category. |
| `categories.delete` | `zohoexpense.api.categories.delete` | `destructive` | Delete an existing expense category. |
| `categories.disable` | `zohoexpense.api.categories.disable` | `write` | Disable an expense category. |
| `categories.enable` | `zohoexpense.api.categories.enable` | `write` | Enable an expense category. |
| `categories.get` | `zohoexpense.api.categories.get` | `read` | Details of an existing expense category. |
| `categories.list` | `zohoexpense.api.categories.list` | `read` | List of all active expense categories. |
| `categories.update` | `zohoexpense.api.categories.update` | `write` | Update the details of an existing expense category. |
| `currencies.create` | `zohoexpense.api.currencies.create` | `write` | Create a currency. |
| `currencies.delete` | `zohoexpense.api.currencies.delete` | `destructive` | Delete an existing currency. |
| `currencies.get` | `zohoexpense.api.currencies.get` | `read` | Details of an existing currency. |
| `currencies.list` | `zohoexpense.api.currencies.list` | `read` | Details of all existing currencies. |
| `currencies.update` | `zohoexpense.api.currencies.update` | `write` | Update the details of an existing currency. |
| `customers.create` | `zohoexpense.api.customers.create` | `write` | Create a new customer. |
| `customers.delete` | `zohoexpense.api.customers.delete` | `destructive` | Delete an existing customer. |
| `customers.get` | `zohoexpense.api.customers.get` | `read` | Details of an existing customer. |
| `customers.list` | `zohoexpense.api.customers.list` | `read` | List of all customers. |
| `customers.update` | `zohoexpense.api.customers.update` | `write` | Update the details of an existing customer. |
| `expenses.addComment` | `zohoexpense.api.expenses.addComment` | `write` | To add a comment to an expense, pass the organization ID, specify the expense, and include the comment text in the request body. |
| `expenses.addDocuments` | `zohoexpense.api.expenses.addDocuments` | `write` | To attach documents to an expense, pass the organization ID and specify the expense. Upload the document files (PDF, JPG, or PNG) in the request body. You can optionally flag one document as the primary document at the time of upload. |
| `expenses.addMany` | `zohoexpense.api.expenses.addMany` | `write` | To create multiple expenses in a single request, pass the organization ID and provide an array of expense objects in the request body. Each object must include the amount, currency, date, and category. Additional expense-level fields can be included per object as needed. |
| `expenses.associateTags` | `zohoexpense.api.expenses.associateTags` | `write` | To link tags to an expense, pass the organization ID, specify the expense, and provide an array of tag identifiers in the request body. Tags must already exist in your organization. Use the Tags API to create them before associating. |
| `expenses.comments.delete` | `zohoexpense.api.expenses.comments.delete` | `destructive` | To delete a comment, pass the organization ID and specify both the expense and the comment. Users can only delete comments they authored. |
| `expenses.create` | `zohoexpense.api.expenses.create` | `write` | To create a new expense, pass the organization ID. Provide the amount, currency, date, and expense category as required fields. You can also include optional details such as merchant name, description, payment mode, project, cost center, tags, and custom fields. |
| `expenses.delete` | `zohoexpense.api.expenses.delete` | `destructive` | To delete a single expense, pass the organization ID and specify the expense in the request URL. You cannot delete expenses in the Submitted, Approved, and Reimbursed statuses. |
| `expenses.deleteMany` | `zohoexpense.api.expenses.deleteMany` | `destructive` | To delete multiple expenses at once, pass the organization ID and provide an array of expense identifiers in the request body. You cannot delete expenses in the Submitted, Approved, and Reimbursed statuses. |
| `expenses.documents.delete` | `zohoexpense.api.expenses.documents.delete` | `destructive` | To remove a document from an expense, pass the organization ID and specify both the expense and the document. |
| `expenses.fieldUpdateMany` | `zohoexpense.api.expenses.fieldUpdateMany` | `write` | To update a single field across multiple expenses at once, pass the organization ID and provide an array of expense identifiers, the field name to update, and the new value. |
| `expenses.get` | `zohoexpense.api.expenses.get` | `read` | To retrieve the full details of a specific expense, pass the organization ID along with the expense identifier in the request URL. |
| `expenses.getDocument` | `zohoexpense.api.expenses.getDocument` | `read` | To retrieve a specific document attached to an expense, pass the organization ID and specify both the expense and the document. |
| `expenses.list` | `zohoexpense.api.expenses.list` | `read` | To retrieve all expenses in your organization, pass the organization ID. You can narrow down the results using optional filters such as status, category, project, submitted by, and date range. |
| `expenses.listComments` | `zohoexpense.api.expenses.listComments` | `read` | To retrieve all comments on an expense, pass the organization ID and specify the expense. |
| `expenses.listDuplicates` | `zohoexpense.api.expenses.listDuplicates` | `read` | To retrieve expenses flagged as potential duplicates in your organization, pass the organization ID. You can optionally filter the results by date range, status, or the employee who submitted the expenses. |
| `expenses.markPrimaryDocument` | `zohoexpense.api.expenses.markPrimaryDocument` | `write` | To set a document as the primary document for an expense, pass the organization ID and specify both the expense and the document. |
| `expenses.merge` | `zohoexpense.api.expenses.merge` | `destructive` | To merge multiple expenses into one, pass the organization ID. Provide an array of at least two expense identifiers and specify which one should be the primary expense, the one into which the others will be merged. You cannot merge Submitted, Approved, and Reimbursed expenses. |
| `expenses.skipDuplicate` | `zohoexpense.api.expenses.skipDuplicate` | `write` | To mark an expense as not a duplicate and bypass further duplicate detection, pass the organization ID and specify the expense. |
| `expenses.split` | `zohoexpense.api.expenses.split` | `destructive` | To split an expense, pass the organization ID and specify the expense. Provide an array of split objects, each containing the amount and category. The sum of all split amounts must equal the original expense amount. You can optionally assign different project, cost center, or custom field values to each split. |
| `expenses.update` | `zohoexpense.api.expenses.update` | `write` | To update an expense, pass the organization ID and specify the expense in the request URL. Include only the fields you want to update, such as amount, date, category, merchant name, description, project, cost center, or custom fields. |
| `organizations.create` | `zohoexpense.api.organizations.create` | `write` | Create an organization. |
| `organizations.get` | `zohoexpense.api.organizations.get` | `read` | Get the details of an organization. |
| `organizations.list` | `zohoexpense.api.organizations.list` | `read` | Get the list of organizations. |
| `organizations.update` | `zohoexpense.api.organizations.update` | `write` | Update the details of an organization. |
| `projects.activate` | `zohoexpense.api.projects.activate` | `write` | Mark a project as active. |
| `projects.create` | `zohoexpense.api.projects.create` | `write` | Create a new project. |
| `projects.deactivate` | `zohoexpense.api.projects.deactivate` | `write` | Mark a project as inactive. |
| `projects.delete` | `zohoexpense.api.projects.delete` | `destructive` | Delete an existing project. |
| `projects.get` | `zohoexpense.api.projects.get` | `read` | Details of an existing project. |
| `projects.list` | `zohoexpense.api.projects.list` | `read` | List of all projects. |
| `projects.update` | `zohoexpense.api.projects.update` | `write` | Update the details of an existing project. |
| `receipts.upload` | `zohoexpense.api.receipts.upload` | `destructive` | <p>Upload receipts for autoscanning.</p>. |
| `reportingTags.activate` | `zohoexpense.api.reportingTags.activate` | `write` | Mark a reporting tag as active so that you can use it on entities which you allowed.  A newly created tag will be in draft state. Use this to mark that tag as ready. |
| `reportingTags.activateOption` | `zohoexpense.api.reportingTags.activateOption` | `write` | Mark a reporting tag's option as active. |
| `reportingTags.create` | `zohoexpense.api.reportingTags.create` | `write` | Create a reporting tag. |
| `reportingTags.deactivate` | `zohoexpense.api.reportingTags.deactivate` | `write` | Mark a reporting tag as inactive. |
| `reportingTags.deactivateOption` | `zohoexpense.api.reportingTags.deactivateOption` | `write` | Mark a reporting tag's option as inactive. |
| `reportingTags.delete` | `zohoexpense.api.reportingTags.delete` | `destructive` | Delete a reporting tag. If there are any usages of the reporting tag in transactions,  custom views or workflows, you will not be able to delete the tag. |
| `reportingTags.list` | `zohoexpense.api.reportingTags.list` | `read` | Get a list of all reporting tags in the preferred order that you can set. |
| `reportingTags.markDefaultOption` | `zohoexpense.api.reportingTags.markDefaultOption` | `write` | Mark an option as the default option or clear default option for a reporting tag. |
| `reportingTags.options.get` | `zohoexpense.api.reportingTags.options.get` | `read` | Get the options and its criteria details of a reporting tag. For each page, you can retrieve only 200 options. |
| `reportingTags.options.list` | `zohoexpense.api.reportingTags.options.list` | `read` | Get all options for a reporting tag. |
| `reportingTags.reorder` | `zohoexpense.api.reportingTags.reorder` | `write` | Reorder the reporting tags in your organization. The order of tags will be followed in transactions and reports. |
| `reportingTags.update` | `zohoexpense.api.reportingTags.update` | `write` | Update a reporting tag. |
| `reportingTags.updateCriteria` | `zohoexpense.api.reportingTags.updateCriteria` | `write` | Update the visibility conditions (or filter in some places) of a reporting tag. You can set other tags or location as filters for a tag. Check our help document to know about the requirements of a tag to be associated as a filter to another tag. |
| `reportingTags.updateOptions` | `zohoexpense.api.reportingTags.updateOptions` | `write` | Create, update or delete the options of a reporting tag. Reorder and arrange them in an hierarchical structure as per your organization requirements. <br><b>NOTE:</b> <br><ol> <li>An option cannot be a child option beyond five hierarchical level.</li> <li>The overall children of an option cannot exceed 500 options.</li></ol>. |
| `reports.addComment` | `zohoexpense.api.reports.addComment` | `write` | Add a comment to a report, optionally tying the comment to a specific expense line. |
| `reports.addExpense` | `zohoexpense.api.reports.addExpense` | `write` | Attach a single expense to a report. Useful when the caller is operating in the context of an expense rather than a report. |
| `reports.addExpenses` | `zohoexpense.api.reports.addExpenses` | `write` | Attach one or more existing expenses to a report. |
| `reports.approvalHistory` | `zohoexpense.api.reports.approvalHistory` | `read` | Retrieve the complete approval audit trail for a specific report by providing the report ID and the organization ID. The response returns a chronological list of all approval actions taken on the report, including each entry's status transition (previous status to new status), the approver's name and email, any comments left during approval or rejection, and the date and time of each action. |
| `reports.approve` | `zohoexpense.api.reports.approve` | `destructive` | Approve a submitted report by providing the report ID and the organization ID. The report must currently be in "submitted" status, and the user must be an authorized approver in the report's approval workflow. Upon success, the report's status transitions to "approved" and the submitter is notified. |
| `reports.approveMany` | `zohoexpense.api.reports.approveMany` | `destructive` | Approve multiple submitted reports at once by providing the organization ID and an array of report IDs. All selected reports must currently be in "submitted" status, and the authenticated user must be an authorized approver for each of them. Upon success, all specified reports transition to "approved" status and the respective submitters are notified. |
| `reports.archive` | `zohoexpense.api.reports.archive` | `write` | Archive a report. |
| `reports.archiveMany` | `zohoexpense.api.reports.archiveMany` | `write` | Archive multiple reports in a single request by providing the organization ID and an array of report IDs. Archiving moves completed or older reports out of the active view without deleting them, helping users keep their workspace organized. Archived reports can still be accessed and searched but will no longer appear in the default report listing. |
| `reports.associateTags` | `zohoexpense.api.reports.associateTags` | `write` | Associate or update tags on a report. |
| `reports.attachments.delete` | `zohoexpense.api.reports.attachments.delete` | `destructive` | Delete a specific attachment from a report. Set `unassociate=true` to detach the file from the report without deleting it. |
| `reports.cancelReimbursement` | `zohoexpense.api.reports.cancelReimbursement` | `destructive` | Cancel a previously recorded reimbursement on a report. |
| `reports.changeStatus` | `zohoexpense.api.reports.changeStatus` | `destructive` | Apply a generic status change action to a report. |
| `reports.changeStatusMany` | `zohoexpense.api.reports.changeStatusMany` | `destructive` | Apply a generic status change action to multiple reports in a single call. |
| `reports.comments.delete` | `zohoexpense.api.reports.comments.delete` | `destructive` | Delete a comment from a report. |
| `reports.create` | `zohoexpense.api.reports.create` | `write` | Create a new report in your organization by providing the report name, start date, end date, and organization ID - all of which are mandatory. Optionally, you can include a description of the report's purpose, attach existing expenses by passing their expense IDs, associate the report with a customer or project, add custom field values, and apply tags for categorization. The expenses array accepts objects containing the expense_id and an order value to control sequencing within the report. |
| `reports.delete` | `zohoexpense.api.reports.delete` | `destructive` | Permanently delete a report by providing the organization ID and report ID. The report must typically be in "draft" or "rejected" status to be eligible for deletion - reports that have been submitted, approved, or reimbursed cannot be deleted. This action is irreversible and removes the report from the system. The expenses associated with the report will be listed as unreported expenses in the Expenses module, available to be added to a new report. |
| `reports.deleteMany` | `zohoexpense.api.reports.deleteMany` | `destructive` | Permanently delete multiple reports in a single request by providing the organization ID and report IDs. The reports must typically be in "draft" or "rejected" status to be eligible for deletion - reports that have been submitted, approved, or reimbursed cannot be deleted. This action is irreversible and removes the reports from the system. The expenses associated with the report will be listed as unreported expenses in the Expenses module, available to be added to a new report. |
| `reports.export` | `zohoexpense.api.reports.export` | `write` | Trigger an asynchronous export of a report. |
| `reports.fieldUpdateMany` | `zohoexpense.api.reports.fieldUpdateMany` | `write` | Apply the same field updates to multiple reports in a single call (mass edit). |
| `reports.forwardApproval` | `zohoexpense.api.reports.forwardApproval` | `destructive` | Forward the approval of a report to another approver. |
| `reports.forwardApprovalMany` | `zohoexpense.api.reports.forwardApprovalMany` | `destructive` | Forward the approval of multiple reports to another approver in a single call. |
| `reports.get` | `zohoexpense.api.reports.get` | `read` | Fetch the complete details of a specific report by providing the report ID and the organization ID. The response includes the full report metadata, all associated line-item expenses with their amounts, categories, merchants, receipts, tax details, and mileage information. It also returns the complete approval chain (current, next, and previous approver), any reimbursements already recorded, advance payments applied against the report, unreported expenses available to add, and the list of users involved in the workflow. |
| `reports.getAttachment` | `zohoexpense.api.reports.getAttachment` | `read` | Download a specific attachment file associated with a report. |
| `reports.getBudgetSummary` | `zohoexpense.api.reports.getBudgetSummary` | `read` | Retrieve the budget vs. actual summary for a report. |
| `reports.getReceipt` | `zohoexpense.api.reports.getReceipt` | `read` | Download the receipt file associated with a report. |
| `reports.getReimbursement` | `zohoexpense.api.reports.getReimbursement` | `read` | Retrieve the reimbursement details associated with a report. |
| `reports.list` | `zohoexpense.api.reports.list` | `read` | Retrieve a list of all reports belonging to your organization. You must provide the organization ID. You can narrow down results by filtering on report status (draft, submitted, approved, rejected, reimbursed, or recalled) using the filter_by query parameter. The response returns each report's summary information including report name, number, status, total amounts, submission and approval dates, approver details, policy info, and custom field values. |
| `reports.reimburse` | `zohoexpense.api.reports.reimburse` | `destructive` | Record a reimbursement against an approved report by providing the report ID and the organization ID. The report must be in "approved" status and the authenticated user must have reimbursement permissions within the organization. The reimbursement can be recorded offline or paid online. For an offline (manual) reimbursement, account_id - the paid-through account from which the amount is paid - is mandatory; amount (defaults to the report's reimbursable amount), date, reference_number, currency_id, exchange_rate and notes are optional. For an online reimbursement, a payment gateway must be configured for the organization and both account_id (the source account linked to the gateway) and bank_account_id (the employee's bank account to be paid) are mandatory, with the payment authorized using payment_token, or otp together with otp_id. |
| `reports.reimburseMany` | `zohoexpense.api.reports.reimburseMany` | `destructive` | Record reimbursements for multiple approved reports at once by providing the organization ID and an array of report IDs. All selected reports must be in "approved" status and the authenticated user must have reimbursement permissions within the organization. Use the via_online flag to choose the mode. For an offline reimbursement (via_online=false), account_id - the paid-through account from which the amount is paid - is mandatory, while reimbursed_date and reference_number are optional. For an online reimbursement (via_online=true), a payment gateway must be configured for the organization and account_id (the source account linked to the gateway) along with a configured employee bank account for each report are mandatory. |
| `reports.reject` | `zohoexpense.api.reports.reject` | `destructive` | Reject a submitted report by providing the report ID and the organization ID. You can optionally include a comments field in the request body explaining the reason for rejection (e.g., "Purpose is not valid."). The report must be in "submitted" status and the user must be an authorized approver. Once rejected, the report is sent back to the submitter who can then revise and resubmit it. |
| `reports.rejectExpense` | `zohoexpense.api.reports.rejectExpense` | `destructive` | Reject a single expense line item within a report. |
| `reports.rejectExpensesMany` | `zohoexpense.api.reports.rejectExpensesMany` | `destructive` | Reject multiple expense line items within a report in a single call. |
| `reports.rejectMany` | `zohoexpense.api.reports.rejectMany` | `destructive` | Reject multiple submitted reports in a single request by providing the organization ID and an array of report IDs. The user can include a comment explaining the reason for rejection, which will apply to all the selected reports. All reports must be in "submitted" status and the authenticated user must be an authorized approver. Once rejected, the reports are sent back to their respective submitters for revision. |
| `reports.removeAdvancePayment` | `zohoexpense.api.reports.removeAdvancePayment` | `write` | Detach one or more advance payments from a report. |
| `reports.removeExpenses` | `zohoexpense.api.reports.removeExpenses` | `write` | Detach one or more expenses from a report. |
| `reports.resetSubstatusMany` | `zohoexpense.api.reports.resetSubstatusMany` | `write` | Reset the substatus field for multiple reports in a single call. |
| `reports.reuploadAttachment` | `zohoexpense.api.reports.reuploadAttachment` | `write` | Replace the contents of an existing attachment, optionally sourcing the new file from a cloud provider. |
| `reports.share` | `zohoexpense.api.reports.share` | `destructive` | Share a report with other users in the organization. |
| `reports.submit` | `zohoexpense.api.reports.submit` | `destructive` | Submit a draft or recalled report for approval by providing the report ID and the organization ID. The user must select an approver to whom the report will be submitted and can specify email addresses of recipients to be CCed on submission. The report must be in "draft" or "recalled" status, should have at least one expense attached before submission can succeed. |
| `reports.submitMany` | `zohoexpense.api.reports.submitMany` | `destructive` | Submit multiple reports for approval in a single request by providing the organization ID and an array of report IDs. The user must select an approver to whom the reports will be submitted and can specify email addresses of recipients to be CCed on the submission notification. All selected reports must be in "draft" or "recalled" status, should have at least one expense attached, and all mandatory fields must be complete before submission can succeed. |
| `reports.takeback` | `zohoexpense.api.reports.takeback` | `write` | Recall a submitted report. |
| `reports.unarchive` | `zohoexpense.api.reports.unarchive` | `write` | Unarchive a report. |
| `reports.unarchiveMany` | `zohoexpense.api.reports.unarchiveMany` | `write` | Restore multiple previously archived reports back to the active list by providing the organization ID and an array of report IDs. Once unarchived, the reports will reappear in the default report listing and resume their previous status. This action is useful when an archived report needs further action or review. |
| `reports.update` | `zohoexpense.api.reports.update` | `write` | Update an existing report by providing its report ID and the organization ID. You can optionally update the report name, description, start date, end date, customer or project association, custom field values, and tags. Note that the report must typically be in a draft or recalled state to be editable - reports that have already been submitted or approved cannot be modified without first being recalled. |
| `reports.uploadAttachment` | `zohoexpense.api.reports.uploadAttachment` | `write` | Upload one or more attachments to a report. Supports common file types up to 10 MB each, with a max of 20 files per request. |
| `reports.validate` | `zohoexpense.api.reports.validate` | `read` | Validate a report before submission. Returns any policy violations, missing-receipt warnings, or other issues that would block submission. |
| `taxes.create` | `zohoexpense.api.taxes.create` | `write` | Create a tax. |
| `taxes.delete` | `zohoexpense.api.taxes.delete` | `destructive` | Delete an existing tax. |
| `taxes.get` | `zohoexpense.api.taxes.get` | `read` | Details of an existing tax. |
| `taxes.getGroup` | `zohoexpense.api.taxes.getGroup` | `read` | Details of an existing tax group. |
| `taxes.list` | `zohoexpense.api.taxes.list` | `read` | Details of all existing taxes. |
| `taxes.update` | `zohoexpense.api.taxes.update` | `write` | Update the details of an existing tax. |
| `trips.approve` | `zohoexpense.api.trips.approve` | `destructive` | Approve a submitted trip request. |
| `trips.cancel` | `zohoexpense.api.trips.cancel` | `write` | Cancel a trip. |
| `trips.close` | `zohoexpense.api.trips.close` | `write` | Close an approved trip. |
| `trips.create` | `zohoexpense.api.trips.create` | `write` | Create a new trip. |
| `trips.delete` | `zohoexpense.api.trips.delete` | `destructive` | Delete a trip request. Approved, Closed and Cancelled trips cannot be deleted. |
| `trips.get` | `zohoexpense.api.trips.get` | `read` | Retrieve details of an existing trip. |
| `trips.list` | `zohoexpense.api.trips.list` | `read` | List all existing trips. |
| `trips.reject` | `zohoexpense.api.trips.reject` | `destructive` | Reject a submitted trip request. |
| `trips.update` | `zohoexpense.api.trips.update` | `write` | Updates an existing trip with the provided details. Fields not included in the request will retain their current values. |
| `users.activate` | `zohoexpense.api.users.activate` | `write` | Make an user active. |
| `users.assignRole` | `zohoexpense.api.users.assignRole` | `write` | Assign a role to user. |
| `users.create` | `zohoexpense.api.users.create` | `destructive` | Create a new user. |
| `users.deactivate` | `zohoexpense.api.users.deactivate` | `write` | Make an user inactive. |
| `users.delete` | `zohoexpense.api.users.delete` | `destructive` | Delete an existing user. |
| `users.get` | `zohoexpense.api.users.get` | `read` | Details of an existing user. |
| `users.list` | `zohoexpense.api.users.list` | `read` | Details of all existing users. |
| `users.update` | `zohoexpense.api.users.update` | `write` | Update the details of an existing user. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohoexpense

## License

Apache-2.0
