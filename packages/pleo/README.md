# @corsair-dev/pleo

Read Pleo balances and accounting entries, download receipts, and manage exports, employees, tags and vendors.

## Install

```bash
pnpm add @corsair-dev/pleo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accountingEntries.get` | `pleo.api.accountingEntries.get` | `read` | Fetch a single accounting entry by id. The response describes the matching Pleo accounting entries resource. |
| `accountingEntries.search` | `pleo.api.accountingEntries.search` | `read` | Fetch accounting entries based on filters. The response describes the matching Pleo accounting entries resource. |
| `accounts.create` | `pleo.api.accounts.create` | `destructive` | The integration sends a request to this endpoint to create a corresponding account in Pleo for any new record created in the external ERP/accounting system. The request will fail if an account with the same `externalId` and `companyId` already exists in Pleo. |
| `accounts.createMany` | `pleo.api.accounts.createMany` | `destructive` | Creates multiple bookkeeping accounts in a single batch operation. This endpoint validates each account in the batch and returns both successfully created accounts and failed items with their failure reasons. Accounts that pass validation will be created, while invalid accounts will be returned in the failed list. |
| `accounts.delete` | `pleo.api.accounts.delete` | `destructive` | Deletes an existing account in Pleo. Only accounts not linked to any accounting entries can be deleted. Trying to delete an account linked to accounting entries will result in an error. If an account is linked, it can only be archived. Use UPDATE endpoint to archive an account. |
| `accounts.get` | `pleo.api.accounts.get` | `read` | Search for a specific account by its ID. |
| `accounts.search` | `pleo.api.accounts.search` | `read` | Retrieves a list of accounts with companyId and other optional filters. Results are paginated. |
| `accounts.update` | `pleo.api.accounts.update` | `destructive` | Update details of an existing account in Pleo. The integration must send a request to this endpoint when it is trying to archive an account linked to accounting entries. |
| `bookkeepingAggregations.list` | `pleo.api.bookkeepingAggregations.list` | `read` | Get a list of aggregated bookkeeping category groups. |
| `bookkeepingCategories.create` | `pleo.api.bookkeepingCategories.create` | `destructive` | Creates a new bookkeeping category within a bookkeeping category group in Pleo. |
| `bookkeepingCategories.delete` | `pleo.api.bookkeepingCategories.delete` | `destructive` | Deletes an existing bookkeeping category in Pleo. The category cannot be deleted if linked to accounts. |
| `bookkeepingCategories.get` | `pleo.api.bookkeepingCategories.get` | `read` | Use this endpoint to fetch a bookkeeping category by its categoryId. |
| `bookkeepingCategories.search` | `pleo.api.bookkeepingCategories.search` | `read` | Fetches a paginated list of bookkeeping categories. You can filter by company ID, category IDs, archived status, account IDs, or category group IDs. |
| `bookkeepingCategories.update` | `pleo.api.bookkeepingCategories.update` | `destructive` | Updates an existing bookkeeping category. |
| `bookkeepingGroups.create` | `pleo.api.bookkeepingGroups.create` | `destructive` | Creates a new bookkeeping category group in Pleo. |
| `bookkeepingGroups.delete` | `pleo.api.bookkeepingGroups.delete` | `destructive` | Deletes an existing bookkeeping category group in Pleo. |
| `bookkeepingGroups.get` | `pleo.api.bookkeepingGroups.get` | `read` | Use this endpoint to fetch a bookkeeping category group by its categoryGroupId. |
| `bookkeepingGroups.search` | `pleo.api.bookkeepingGroups.search` | `read` | Fetches a paginated list of bookkeeping category groups for the given company ID. You can filter by group IDs, name, type, or archived status. |
| `bookkeepingGroups.update` | `pleo.api.bookkeepingGroups.update` | `destructive` | Updates an existing bookkeeping category group in Pleo. |
| `companies.get` | `pleo.api.companies.get` | `read` | Search for a specific company by company ID. |
| `companies.getBalance` | `pleo.api.companies.getBalance` | `read` | Fetches the current balance of all accounts for a company. |
| `companies.list` | `pleo.api.companies.list` | `read` | Use this endpoint to search for companies associated with a specific organisation. |
| `credentials.inspect` | `pleo.api.credentials.inspect` | `read` | Returns the detail of the current authentication and what scope of the authentication (i.e API KEY or OAuth bearer token). |
| `employees.create` | `pleo.api.employees.create` | `destructive` | Use this endpoint to create an employee with the member role. The company is taken from the access token; companyId only needs to be sent when the token is scoped to an organisation. If no user exists for the email, one is created and an invitation email to join Pleo is sent once the employee is fully set up. No verification email is sent. If the user already exists, no invitation is sent. When hasCardAccess is true, the company's default spending limits are applied to the employee. |
| `employees.delete` | `pleo.api.employees.delete` | `destructive` | Use this endpoint to delete an employee. The employee loses access to the company, their cards are destroyed and they are removed from their team. No request body is needed. |
| `employees.get` | `pleo.api.employees.get` | `read` | Search for a specific employee by employee ID. |
| `employees.list` | `pleo.api.employees.list` | `read` | Use this endpoint to search for multiple employees. By default only active employees are returned; set the includeDeleted query parameter to true to also include deleted employees, which are flagged with isDeleted=true. |
| `employees.update` | `pleo.api.employees.update` | `destructive` | Use this endpoint to update an employee's first name, last name, email, job title, phone, code and role. Fields that are omitted are left unchanged. Changing the email does not take effect immediately: a verification email is sent and the email is only changed once the user confirms it, so the response still contains the current email until then. |
| `exportItems.list` | `pleo.api.exportItems.list` | `read` | An export item = an accounting entry transformed into an exportable entry. The accounting and bookkeeping information is collected from an accounting entry to form an export item. • A request to this endpoint retrieves a list of export items selected for export. • Please note that you can retrieve a list of export items only from `pending` and `in_progress` export jobs. |
| `exportJobs.create` | `pleo.api.exportJobs.create` | `destructive` | Use this endpoint to create a new export job that would transfer a list of specific accounting entries from Pleo to the target ERP/accounting system. |
| `exportJobs.get` | `pleo.api.exportJobs.get` | `read` | Retrieve an export job by a specific export job ID. |
| `exportJobs.getItem` | `pleo.api.exportJobs.getItem` | `read` | Retrieve an export job item for a given accounting entry ID. The response describes the matching Pleo export jobs resource. |
| `exportJobs.list` | `pleo.api.exportJobs.list` | `read` | Fetch a list of export jobs. |
| `exportJobs.listItems` | `pleo.api.exportJobs.listItems` | `read` | An export job item tracks the export progress of a specific accounting entry in an export job. Use this endpoint to retrieve a list of export job items that you want to track. |
| `exportJobs.recordEvent` | `pleo.api.exportJobs.recordEvent` | `destructive` | The Export Job Events imply the current status of the Export Job through the export lifecycle. Send a request to this endpoint to update the status of the export job. If an export job has failed, mention the failure reason and the reason type. |
| `exportJobs.updateItems` | `pleo.api.exportJobs.updateItems` | `destructive` | Update the status and other attributes of the export job items in batches of 100. This API only supports updating up to 100 items. |
| `receipts.download` | `pleo.api.receipts.download` | `read` | Download the receipt file for the specified accounting entry. Pleo issues a temporary link which the plugin uses to fetch the file. |
| `receipts.list` | `pleo.api.receipts.list` | `read` | Get all receipts of an accounting entry. The response describes the matching Pleo accounting entries resource. |
| `receipts.search` | `pleo.api.receipts.search` | `read` | Apply filters to search for specific accounting entry receipts. The response describes the matching Pleo accounting entries resource. |
| `subscriptions.create` | `pleo.api.subscriptions.create` | `destructive` | Creates a subscription for given event type(s). |
| `subscriptions.delete` | `pleo.api.subscriptions.delete` | `destructive` | Removes the specified subscription record. |
| `subscriptions.get` | `pleo.api.subscriptions.get` | `read` | Fetches subscription details by the specific subscription ID. |
| `subscriptions.list` | `pleo.api.subscriptions.list` | `read` | Retrieves a list of subscriptions for the specific event types (registered for the specific company or organisation by the third party application). |
| `subscriptions.listActivities` | `pleo.api.subscriptions.listActivities` | `read` | Fetches subscription activities of a given subscription. |
| `subscriptions.update` | `pleo.api.subscriptions.update` | `destructive` | Modifies the subscription details. |
| `tagAggregations.getGroup` | `pleo.api.tagAggregations.getGroup` | `read` | Retrieve an active or archived tag group and its dimensions by tag group ID. |
| `tagAggregations.listGroups` | `pleo.api.tagAggregations.listGroups` | `read` | either the `company_id` or the `organization_id` query parameter MUST be provided. If you supply both, the `company_id` will be used. If you supply neither, the request will fail. If you supply the `company_id`, the response will contain only the tag groups for that company. If you supply the `organization_id`, the response will contain the tag groups for all companies in the organization. If you supply the `company_id` and the `organization_id`, the response will contain only the tag groups for the company. If you supply the `tag_group_ids` query parameter, the response will contain only the tag groups with the given IDs, including archived ones. |
| `tagAggregations.searchTags` | `pleo.api.tagAggregations.searchTags` | `read` | Retrieve tags for a company in aggregated format. |
| `tagDimensions.create` | `pleo.api.tagDimensions.create` | `write` | Create a new dimension value for a tag. |
| `tagDimensions.delete` | `pleo.api.tagDimensions.delete` | `destructive` | Delete a dimension value for a tag. |
| `tagDimensions.get` | `pleo.api.tagDimensions.get` | `read` | Retrieve a dimension value. The response describes the matching Pleo tags resource. |
| `tagDimensions.list` | `pleo.api.tagDimensions.list` | `read` | Retrieve a list of dimension values for a tag. |
| `tagDimensions.update` | `pleo.api.tagDimensions.update` | `destructive` | Update a dimension value for a tag. |
| `tagGroupDimensions.create` | `pleo.api.tagGroupDimensions.create` | `write` | Create a new tag group dimension. The response describes the matching Pleo tag groups resource. |
| `tagGroupDimensions.delete` | `pleo.api.tagGroupDimensions.delete` | `destructive` | Delete a tag group dimension. The response describes the matching Pleo tag groups resource. |
| `tagGroupDimensions.get` | `pleo.api.tagGroupDimensions.get` | `read` | Retrieve a tag group dimension. The response describes the matching Pleo tag groups resource. |
| `tagGroupDimensions.list` | `pleo.api.tagGroupDimensions.list` | `read` | Retrieve a list of tag group dimensions excluding the name and code dimensions which are always present in a tag group. The name and code dimensions are returned only when they do not follow the standard name and code naming convention. |
| `tagGroupDimensions.update` | `pleo.api.tagGroupDimensions.update` | `destructive` | Update a tag group dimension by its ID. |
| `tagGroups.create` | `pleo.api.tagGroups.create` | `write` | Create a new tag group in Pleo. |
| `tagGroups.delete` | `pleo.api.tagGroups.delete` | `destructive` | Delete a tag group by its ID. |
| `tagGroups.get` | `pleo.api.tagGroups.get` | `read` | Retrieve details of a tag group by its ID. |
| `tagGroups.list` | `pleo.api.tagGroups.list` | `read` | either the `company_id` or the `organization_id` query parameter MUST be provided. If you supply both, the `company_id` will be used. If you supply neither, the request will fail. If you supply the `company_id`, the response will contain only the tag groups for that company. If you supply the `organization_id`, the response will contain the tag groups for all companies in the organization. If you supply the `company_id` and the `organization_id`, the response will contain only the tag groups for the company. |
| `tagGroups.update` | `pleo.api.tagGroups.update` | `destructive` | Modify details of a tag group by its ID. |
| `tags.archiveMany` | `pleo.api.tags.archiveMany` | `destructive` | Bulk archive or unarchive Tags for a company. |
| `tags.create` | `pleo.api.tags.create` | `write` | Create a new tag for a tag group in Pleo. |
| `tags.delete` | `pleo.api.tags.delete` | `destructive` | Delete a tag by its ID. |
| `tags.deleteMany` | `pleo.api.tags.deleteMany` | `destructive` | Bulk delete tags for a company. |
| `tags.get` | `pleo.api.tags.get` | `read` | Retrieve details of a tag by its ID. |
| `tags.listInGroup` | `pleo.api.tags.listInGroup` | `read` | Retrieve a list of tags associated with a tag group. |
| `tags.search` | `pleo.api.tags.search` | `read` | Search tags. The response describes the matching Pleo tags resource. |
| `tags.update` | `pleo.api.tags.update` | `destructive` | Modify details of a tag by its ID. |
| `taxCodes.create` | `pleo.api.taxCodes.create` | `destructive` | Create a new tax code. The response describes the matching Pleo tax codes resource. |
| `taxCodes.delete` | `pleo.api.taxCodes.delete` | `destructive` | Delete an tax code. The response describes the matching Pleo tax codes resource. |
| `taxCodes.get` | `pleo.api.taxCodes.get` | `read` | Returns a given tax code. The response describes the matching Pleo tax codes resource. |
| `taxCodes.search` | `pleo.api.taxCodes.search` | `read` | Returns a list of tax codes. The response describes the matching Pleo tax codes resource. |
| `taxCodes.update` | `pleo.api.taxCodes.update` | `destructive` | Update an tax code. The response describes the matching Pleo tax codes resource. |
| `teams.addMembers` | `pleo.api.teams.addMembers` | `destructive` | Use this endpoint to add one or more Employees to a Team. An Employee can only be an active member of one Team at a time, so adding an Employee who is already a member of this Team or a different Team does not move them; it returns a per-employee failure with error 'EMPLOYEE_ALREADY_IN_TEAM' for that Employee. |
| `teams.create` | `pleo.api.teams.create` | `destructive` | Use this endpoint to create a new team for the company or organisation the access token is scoped to. If organizationId is supplied, it takes precedence and the access token must be scoped to that organisation. Otherwise, companyId is used if supplied (the access token must have access to that company), defaulting to the company the access token is scoped to if neither is supplied. Team names must be unique (case-insensitive) within the company and its organisation. |
| `teams.delete` | `pleo.api.teams.delete` | `destructive` | Use this endpoint to delete a specific team by its teamId. |
| `teams.get` | `pleo.api.teams.get` | `read` | Use this endpoint to fetch a specific team by teamId. |
| `teams.list` | `pleo.api.teams.list` | `read` | Use this endpoint to search for teams belonging to a company or an organisation. If employeeId or teamId are provided, the results are further filtered to teams matching those ids. |
| `teams.removeMember` | `pleo.api.teams.removeMember` | `destructive` | Use this endpoint to remove an Employee from a Team. If the Employee is not currently a member of the Team, no changes are made, and the call returns '200 OK' with 'false' in the body instead of an error. |
| `teams.update` | `pleo.api.teams.update` | `destructive` | Use this endpoint to update a Team's name and/or code. Both fields are optional. Any field you leave out of the request stays unchanged. To clear the code, send an empty string (""). Leaving out the code field, or sending it as null, also leaves the code unchanged. |
| `vendors.activate` | `pleo.api.vendors.activate` | `destructive` | Updates the vendor state to Active, reflecting its availability in the target ERP/accounting system. |
| `vendors.archive` | `pleo.api.vendors.archive` | `destructive` | Archives a Vendor in Pleo by its id. |
| `vendors.create` | `pleo.api.vendors.create` | `destructive` | This endpoint has the following functions: - Create a corresponding record in Pleo for any new vendor created in the ERP/accounting system. - Create a new vendor in Pleo, without the record yet existing in the ERP/accounting system. |
| `vendors.get` | `pleo.api.vendors.get` | `read` | Retrieves a Vendor in Pleo by its id. The response describes the matching Pleo vendors resource. |
| `vendors.search` | `pleo.api.vendors.search` | `read` | Retrieves a list of vendors with filters. Results are paginated. |
| `vendors.update` | `pleo.api.vendors.update` | `destructive` | Updates a Vendor for a company in Pleo. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pleo

## License

Apache-2.0
