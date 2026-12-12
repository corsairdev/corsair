// Generated with endpoints/operation-types.ts from Pleo's OpenAPI spec:
// one entry per operation in pleo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { pleoSchemaEntry } from './openapi-schema';
import { createPleoOperation as op } from './operations';

export const pleoEndpointsNested = {
	accountingEntries: {
		get: op('accountingEntries.get'),
		search: op('accountingEntries.search'),
	},
	accounts: {
		create: op('accounts.create'),
		createMany: op('accounts.createMany'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		search: op('accounts.search'),
		update: op('accounts.update'),
	},
	bookkeepingAggregations: {
		list: op('bookkeepingAggregations.list'),
	},
	bookkeepingCategories: {
		create: op('bookkeepingCategories.create'),
		delete: op('bookkeepingCategories.delete'),
		get: op('bookkeepingCategories.get'),
		search: op('bookkeepingCategories.search'),
		update: op('bookkeepingCategories.update'),
	},
	bookkeepingGroups: {
		create: op('bookkeepingGroups.create'),
		delete: op('bookkeepingGroups.delete'),
		get: op('bookkeepingGroups.get'),
		search: op('bookkeepingGroups.search'),
		update: op('bookkeepingGroups.update'),
	},
	companies: {
		get: op('companies.get'),
		getBalance: op('companies.getBalance'),
		list: op('companies.list'),
	},
	credentials: {
		inspect: op('credentials.inspect'),
	},
	employees: {
		create: op('employees.create'),
		delete: op('employees.delete'),
		get: op('employees.get'),
		list: op('employees.list'),
		update: op('employees.update'),
	},
	exportItems: {
		list: op('exportItems.list'),
	},
	exportJobs: {
		create: op('exportJobs.create'),
		get: op('exportJobs.get'),
		getItem: op('exportJobs.getItem'),
		list: op('exportJobs.list'),
		listItems: op('exportJobs.listItems'),
		recordEvent: op('exportJobs.recordEvent'),
		updateItems: op('exportJobs.updateItems'),
	},
	receipts: {
		download: op('receipts.download'),
		list: op('receipts.list'),
		search: op('receipts.search'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		listActivities: op('subscriptions.listActivities'),
		update: op('subscriptions.update'),
	},
	tagAggregations: {
		getGroup: op('tagAggregations.getGroup'),
		listGroups: op('tagAggregations.listGroups'),
		searchTags: op('tagAggregations.searchTags'),
	},
	tagDimensions: {
		create: op('tagDimensions.create'),
		delete: op('tagDimensions.delete'),
		get: op('tagDimensions.get'),
		list: op('tagDimensions.list'),
		update: op('tagDimensions.update'),
	},
	tagGroupDimensions: {
		create: op('tagGroupDimensions.create'),
		delete: op('tagGroupDimensions.delete'),
		get: op('tagGroupDimensions.get'),
		list: op('tagGroupDimensions.list'),
		update: op('tagGroupDimensions.update'),
	},
	tagGroups: {
		create: op('tagGroups.create'),
		delete: op('tagGroups.delete'),
		get: op('tagGroups.get'),
		list: op('tagGroups.list'),
		update: op('tagGroups.update'),
	},
	tags: {
		archiveMany: op('tags.archiveMany'),
		create: op('tags.create'),
		delete: op('tags.delete'),
		deleteMany: op('tags.deleteMany'),
		get: op('tags.get'),
		listInGroup: op('tags.listInGroup'),
		search: op('tags.search'),
		update: op('tags.update'),
	},
	taxCodes: {
		create: op('taxCodes.create'),
		delete: op('taxCodes.delete'),
		get: op('taxCodes.get'),
		search: op('taxCodes.search'),
		update: op('taxCodes.update'),
	},
	teams: {
		addMembers: op('teams.addMembers'),
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		removeMember: op('teams.removeMember'),
		update: op('teams.update'),
	},
	vendors: {
		activate: op('vendors.activate'),
		archive: op('vendors.archive'),
		create: op('vendors.create'),
		get: op('vendors.get'),
		search: op('vendors.search'),
		update: op('vendors.update'),
	},
} as const;

export const pleoEndpointSchemas = {
	'accountingEntries.get': pleoSchemaEntry('accountingEntries.get'),
	'accountingEntries.search': pleoSchemaEntry('accountingEntries.search'),
	'accounts.create': pleoSchemaEntry('accounts.create'),
	'accounts.createMany': pleoSchemaEntry('accounts.createMany'),
	'accounts.delete': pleoSchemaEntry('accounts.delete'),
	'accounts.get': pleoSchemaEntry('accounts.get'),
	'accounts.search': pleoSchemaEntry('accounts.search'),
	'accounts.update': pleoSchemaEntry('accounts.update'),
	'bookkeepingAggregations.list': pleoSchemaEntry(
		'bookkeepingAggregations.list',
	),
	'bookkeepingCategories.create': pleoSchemaEntry(
		'bookkeepingCategories.create',
	),
	'bookkeepingCategories.delete': pleoSchemaEntry(
		'bookkeepingCategories.delete',
	),
	'bookkeepingCategories.get': pleoSchemaEntry('bookkeepingCategories.get'),
	'bookkeepingCategories.search': pleoSchemaEntry(
		'bookkeepingCategories.search',
	),
	'bookkeepingCategories.update': pleoSchemaEntry(
		'bookkeepingCategories.update',
	),
	'bookkeepingGroups.create': pleoSchemaEntry('bookkeepingGroups.create'),
	'bookkeepingGroups.delete': pleoSchemaEntry('bookkeepingGroups.delete'),
	'bookkeepingGroups.get': pleoSchemaEntry('bookkeepingGroups.get'),
	'bookkeepingGroups.search': pleoSchemaEntry('bookkeepingGroups.search'),
	'bookkeepingGroups.update': pleoSchemaEntry('bookkeepingGroups.update'),
	'companies.get': pleoSchemaEntry('companies.get'),
	'companies.getBalance': pleoSchemaEntry('companies.getBalance'),
	'companies.list': pleoSchemaEntry('companies.list'),
	'credentials.inspect': pleoSchemaEntry('credentials.inspect'),
	'employees.create': pleoSchemaEntry('employees.create'),
	'employees.delete': pleoSchemaEntry('employees.delete'),
	'employees.get': pleoSchemaEntry('employees.get'),
	'employees.list': pleoSchemaEntry('employees.list'),
	'employees.update': pleoSchemaEntry('employees.update'),
	'exportItems.list': pleoSchemaEntry('exportItems.list'),
	'exportJobs.create': pleoSchemaEntry('exportJobs.create'),
	'exportJobs.get': pleoSchemaEntry('exportJobs.get'),
	'exportJobs.getItem': pleoSchemaEntry('exportJobs.getItem'),
	'exportJobs.list': pleoSchemaEntry('exportJobs.list'),
	'exportJobs.listItems': pleoSchemaEntry('exportJobs.listItems'),
	'exportJobs.recordEvent': pleoSchemaEntry('exportJobs.recordEvent'),
	'exportJobs.updateItems': pleoSchemaEntry('exportJobs.updateItems'),
	'receipts.download': pleoSchemaEntry('receipts.download'),
	'receipts.list': pleoSchemaEntry('receipts.list'),
	'receipts.search': pleoSchemaEntry('receipts.search'),
	'subscriptions.create': pleoSchemaEntry('subscriptions.create'),
	'subscriptions.delete': pleoSchemaEntry('subscriptions.delete'),
	'subscriptions.get': pleoSchemaEntry('subscriptions.get'),
	'subscriptions.list': pleoSchemaEntry('subscriptions.list'),
	'subscriptions.listActivities': pleoSchemaEntry(
		'subscriptions.listActivities',
	),
	'subscriptions.update': pleoSchemaEntry('subscriptions.update'),
	'tagAggregations.getGroup': pleoSchemaEntry('tagAggregations.getGroup'),
	'tagAggregations.listGroups': pleoSchemaEntry('tagAggregations.listGroups'),
	'tagAggregations.searchTags': pleoSchemaEntry('tagAggregations.searchTags'),
	'tagDimensions.create': pleoSchemaEntry('tagDimensions.create'),
	'tagDimensions.delete': pleoSchemaEntry('tagDimensions.delete'),
	'tagDimensions.get': pleoSchemaEntry('tagDimensions.get'),
	'tagDimensions.list': pleoSchemaEntry('tagDimensions.list'),
	'tagDimensions.update': pleoSchemaEntry('tagDimensions.update'),
	'tagGroupDimensions.create': pleoSchemaEntry('tagGroupDimensions.create'),
	'tagGroupDimensions.delete': pleoSchemaEntry('tagGroupDimensions.delete'),
	'tagGroupDimensions.get': pleoSchemaEntry('tagGroupDimensions.get'),
	'tagGroupDimensions.list': pleoSchemaEntry('tagGroupDimensions.list'),
	'tagGroupDimensions.update': pleoSchemaEntry('tagGroupDimensions.update'),
	'tagGroups.create': pleoSchemaEntry('tagGroups.create'),
	'tagGroups.delete': pleoSchemaEntry('tagGroups.delete'),
	'tagGroups.get': pleoSchemaEntry('tagGroups.get'),
	'tagGroups.list': pleoSchemaEntry('tagGroups.list'),
	'tagGroups.update': pleoSchemaEntry('tagGroups.update'),
	'tags.archiveMany': pleoSchemaEntry('tags.archiveMany'),
	'tags.create': pleoSchemaEntry('tags.create'),
	'tags.delete': pleoSchemaEntry('tags.delete'),
	'tags.deleteMany': pleoSchemaEntry('tags.deleteMany'),
	'tags.get': pleoSchemaEntry('tags.get'),
	'tags.listInGroup': pleoSchemaEntry('tags.listInGroup'),
	'tags.search': pleoSchemaEntry('tags.search'),
	'tags.update': pleoSchemaEntry('tags.update'),
	'taxCodes.create': pleoSchemaEntry('taxCodes.create'),
	'taxCodes.delete': pleoSchemaEntry('taxCodes.delete'),
	'taxCodes.get': pleoSchemaEntry('taxCodes.get'),
	'taxCodes.search': pleoSchemaEntry('taxCodes.search'),
	'taxCodes.update': pleoSchemaEntry('taxCodes.update'),
	'teams.addMembers': pleoSchemaEntry('teams.addMembers'),
	'teams.create': pleoSchemaEntry('teams.create'),
	'teams.delete': pleoSchemaEntry('teams.delete'),
	'teams.get': pleoSchemaEntry('teams.get'),
	'teams.list': pleoSchemaEntry('teams.list'),
	'teams.removeMember': pleoSchemaEntry('teams.removeMember'),
	'teams.update': pleoSchemaEntry('teams.update'),
	'vendors.activate': pleoSchemaEntry('vendors.activate'),
	'vendors.archive': pleoSchemaEntry('vendors.archive'),
	'vendors.create': pleoSchemaEntry('vendors.create'),
	'vendors.get': pleoSchemaEntry('vendors.get'),
	'vendors.search': pleoSchemaEntry('vendors.search'),
	'vendors.update': pleoSchemaEntry('vendors.update'),
} satisfies RequiredPluginEndpointSchemas<typeof pleoEndpointsNested>;

export const pleoEndpointMeta = {
	'accountingEntries.get': {
		riskLevel: 'read',
		description:
			'Fetch a single accounting entry by id. The response describes the matching Pleo accounting entries resource.',
	},
	'accountingEntries.search': {
		riskLevel: 'read',
		description:
			'Fetch accounting entries based on filters. The response describes the matching Pleo accounting entries resource.',
	},
	'accounts.create': {
		riskLevel: 'destructive',
		description:
			'The integration sends a request to this endpoint to create a corresponding account in Pleo for any new record created in the external ERP/accounting system. The request will fail if an account with the same `externalId` and `companyId` already exists in Pleo.',
	},
	'accounts.createMany': {
		riskLevel: 'destructive',
		description:
			'Creates multiple bookkeeping accounts in a single batch operation. This endpoint validates each account in the batch and returns both successfully created accounts and failed items with their failure reasons. Accounts that pass validation will be created, while invalid accounts will be returned in the failed list.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an existing account in Pleo. Only accounts not linked to any accounting entries can be deleted. Trying to delete an account linked to accounting entries will result in an error. If an account is linked, it can only be archived. Use UPDATE endpoint to archive an account.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description: 'Search for a specific account by its ID.',
	},
	'accounts.search': {
		riskLevel: 'read',
		description:
			'Retrieves a list of accounts with companyId and other optional filters. Results are paginated.',
	},
	'accounts.update': {
		riskLevel: 'destructive',
		description:
			'Update details of an existing account in Pleo. The integration must send a request to this endpoint when it is trying to archive an account linked to accounting entries.',
	},
	'bookkeepingAggregations.list': {
		riskLevel: 'read',
		description: 'Get a list of aggregated bookkeeping category groups.',
	},
	'bookkeepingCategories.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new bookkeeping category within a bookkeeping category group in Pleo.',
	},
	'bookkeepingCategories.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an existing bookkeeping category in Pleo. The category cannot be deleted if linked to accounts.',
	},
	'bookkeepingCategories.get': {
		riskLevel: 'read',
		description:
			'Use this endpoint to fetch a bookkeeping category by its categoryId.',
	},
	'bookkeepingCategories.search': {
		riskLevel: 'read',
		description:
			'Fetches a paginated list of bookkeeping categories. You can filter by company ID, category IDs, archived status, account IDs, or category group IDs.',
	},
	'bookkeepingCategories.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing bookkeeping category.',
	},
	'bookkeepingGroups.create': {
		riskLevel: 'destructive',
		description: 'Creates a new bookkeeping category group in Pleo.',
	},
	'bookkeepingGroups.delete': {
		riskLevel: 'destructive',
		description: 'Deletes an existing bookkeeping category group in Pleo.',
	},
	'bookkeepingGroups.get': {
		riskLevel: 'read',
		description:
			'Use this endpoint to fetch a bookkeeping category group by its categoryGroupId.',
	},
	'bookkeepingGroups.search': {
		riskLevel: 'read',
		description:
			'Fetches a paginated list of bookkeeping category groups for the given company ID. You can filter by group IDs, name, type, or archived status.',
	},
	'bookkeepingGroups.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing bookkeeping category group in Pleo.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Search for a specific company by company ID.',
	},
	'companies.getBalance': {
		riskLevel: 'read',
		description: 'Fetches the current balance of all accounts for a company.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to search for companies associated with a specific organisation.',
	},
	'credentials.inspect': {
		riskLevel: 'read',
		description:
			'Returns the detail of the current authentication and what scope of the authentication (i.e API KEY or OAuth bearer token).',
	},
	'employees.create': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to create an employee with the member role. The company is taken from the access token; companyId only needs to be sent when the token is scoped to an organisation. If no user exists for the email, one is created and an invitation email to join Pleo is sent once the employee is fully set up. No verification email is sent. If the user already exists, no invitation is sent. When hasCardAccess is true, the company's default spending limits are applied to the employee.",
	},
	'employees.delete': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to delete an employee. The employee loses access to the company, their cards are destroyed and they are removed from their team. No request body is needed.',
	},
	'employees.get': {
		riskLevel: 'read',
		description: 'Search for a specific employee by employee ID.',
	},
	'employees.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to search for multiple employees. By default only active employees are returned; set the includeDeleted query parameter to true to also include deleted employees, which are flagged with isDeleted=true.',
	},
	'employees.update': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to update an employee's first name, last name, email, job title, phone, code and role. Fields that are omitted are left unchanged. Changing the email does not take effect immediately: a verification email is sent and the email is only changed once the user confirms it, so the response still contains the current email until then.",
	},
	'exportItems.list': {
		riskLevel: 'read',
		description:
			'An export item = an accounting entry transformed into an exportable entry. The accounting and bookkeeping information is collected from an accounting entry to form an export item. • A request to this endpoint retrieves a list of export items selected for export. • Please note that you can retrieve a list of export items only from `pending` and `in_progress` export jobs.',
	},
	'exportJobs.create': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to create a new export job that would transfer a list of specific accounting entries from Pleo to the target ERP/accounting system.',
	},
	'exportJobs.get': {
		riskLevel: 'read',
		description: 'Retrieve an export job by a specific export job ID.',
	},
	'exportJobs.getItem': {
		riskLevel: 'read',
		description:
			'Retrieve an export job item for a given accounting entry ID. The response describes the matching Pleo export jobs resource.',
	},
	'exportJobs.list': {
		riskLevel: 'read',
		description: 'Fetch a list of export jobs.',
	},
	'exportJobs.listItems': {
		riskLevel: 'read',
		description:
			'An export job item tracks the export progress of a specific accounting entry in an export job. Use this endpoint to retrieve a list of export job items that you want to track.',
	},
	'exportJobs.recordEvent': {
		riskLevel: 'destructive',
		description:
			'The Export Job Events imply the current status of the Export Job through the export lifecycle. Send a request to this endpoint to update the status of the export job. If an export job has failed, mention the failure reason and the reason type.',
	},
	'exportJobs.updateItems': {
		riskLevel: 'destructive',
		description:
			'Update the status and other attributes of the export job items in batches of 100. This API only supports updating up to 100 items.',
	},
	'receipts.download': {
		riskLevel: 'read',
		description:
			'Download the receipt file for the specified accounting entry. Pleo issues a temporary link which the plugin uses to fetch the file.',
	},
	'receipts.list': {
		riskLevel: 'read',
		description:
			'Get all receipts of an accounting entry. The response describes the matching Pleo accounting entries resource.',
	},
	'receipts.search': {
		riskLevel: 'read',
		description:
			'Apply filters to search for specific accounting entry receipts. The response describes the matching Pleo accounting entries resource.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description: 'Creates a subscription for given event type(s).',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Removes the specified subscription record.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Fetches subscription details by the specific subscription ID.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of subscriptions for the specific event types (registered for the specific company or organisation by the third party application).',
	},
	'subscriptions.listActivities': {
		riskLevel: 'read',
		description: 'Fetches subscription activities of a given subscription.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description: 'Modifies the subscription details.',
	},
	'tagAggregations.getGroup': {
		riskLevel: 'read',
		description:
			'Retrieve an active or archived tag group and its dimensions by tag group ID.',
	},
	'tagAggregations.listGroups': {
		riskLevel: 'read',
		description:
			'either the `company_id` or the `organization_id` query parameter MUST be provided. If you supply both, the `company_id` will be used. If you supply neither, the request will fail. If you supply the `company_id`, the response will contain only the tag groups for that company. If you supply the `organization_id`, the response will contain the tag groups for all companies in the organization. If you supply the `company_id` and the `organization_id`, the response will contain only the tag groups for the company. If you supply the `tag_group_ids` query parameter, the response will contain only the tag groups with the given IDs, including archived ones.',
	},
	'tagAggregations.searchTags': {
		riskLevel: 'read',
		description: 'Retrieve tags for a company in aggregated format.',
	},
	'tagDimensions.create': {
		riskLevel: 'write',
		description: 'Create a new dimension value for a tag.',
	},
	'tagDimensions.delete': {
		riskLevel: 'destructive',
		description: 'Delete a dimension value for a tag.',
	},
	'tagDimensions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a dimension value. The response describes the matching Pleo tags resource.',
	},
	'tagDimensions.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of dimension values for a tag.',
	},
	'tagDimensions.update': {
		riskLevel: 'destructive',
		description: 'Update a dimension value for a tag.',
	},
	'tagGroupDimensions.create': {
		riskLevel: 'write',
		description:
			'Create a new tag group dimension. The response describes the matching Pleo tag groups resource.',
	},
	'tagGroupDimensions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a tag group dimension. The response describes the matching Pleo tag groups resource.',
	},
	'tagGroupDimensions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a tag group dimension. The response describes the matching Pleo tag groups resource.',
	},
	'tagGroupDimensions.list': {
		riskLevel: 'read',
		description:
			'Retrieve a list of tag group dimensions excluding the name and code dimensions which are always present in a tag group. The name and code dimensions are returned only when they do not follow the standard name and code naming convention.',
	},
	'tagGroupDimensions.update': {
		riskLevel: 'destructive',
		description: 'Update a tag group dimension by its ID.',
	},
	'tagGroups.create': {
		riskLevel: 'write',
		description: 'Create a new tag group in Pleo.',
	},
	'tagGroups.delete': {
		riskLevel: 'destructive',
		description: 'Delete a tag group by its ID.',
	},
	'tagGroups.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a tag group by its ID.',
	},
	'tagGroups.list': {
		riskLevel: 'read',
		description:
			'either the `company_id` or the `organization_id` query parameter MUST be provided. If you supply both, the `company_id` will be used. If you supply neither, the request will fail. If you supply the `company_id`, the response will contain only the tag groups for that company. If you supply the `organization_id`, the response will contain the tag groups for all companies in the organization. If you supply the `company_id` and the `organization_id`, the response will contain only the tag groups for the company.',
	},
	'tagGroups.update': {
		riskLevel: 'destructive',
		description: 'Modify details of a tag group by its ID.',
	},
	'tags.archiveMany': {
		riskLevel: 'destructive',
		description: 'Bulk archive or unarchive Tags for a company.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create a new tag for a tag group in Pleo.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description: 'Delete a tag by its ID.',
	},
	'tags.deleteMany': {
		riskLevel: 'destructive',
		description: 'Bulk delete tags for a company.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Retrieve details of a tag by its ID.',
	},
	'tags.listInGroup': {
		riskLevel: 'read',
		description: 'Retrieve a list of tags associated with a tag group.',
	},
	'tags.search': {
		riskLevel: 'read',
		description:
			'Search tags. The response describes the matching Pleo tags resource.',
	},
	'tags.update': {
		riskLevel: 'destructive',
		description: 'Modify details of a tag by its ID.',
	},
	'taxCodes.create': {
		riskLevel: 'destructive',
		description:
			'Create a new tax code. The response describes the matching Pleo tax codes resource.',
	},
	'taxCodes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an tax code. The response describes the matching Pleo tax codes resource.',
	},
	'taxCodes.get': {
		riskLevel: 'read',
		description:
			'Returns a given tax code. The response describes the matching Pleo tax codes resource.',
	},
	'taxCodes.search': {
		riskLevel: 'read',
		description:
			'Returns a list of tax codes. The response describes the matching Pleo tax codes resource.',
	},
	'taxCodes.update': {
		riskLevel: 'destructive',
		description:
			'Update an tax code. The response describes the matching Pleo tax codes resource.',
	},
	'teams.addMembers': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to add one or more Employees to a Team. An Employee can only be an active member of one Team at a time, so adding an Employee who is already a member of this Team or a different Team does not move them; it returns a per-employee failure with error 'EMPLOYEE_ALREADY_IN_TEAM' for that Employee.",
	},
	'teams.create': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to create a new team for the company or organisation the access token is scoped to. If organizationId is supplied, it takes precedence and the access token must be scoped to that organisation. Otherwise, companyId is used if supplied (the access token must have access to that company), defaulting to the company the access token is scoped to if neither is supplied. Team names must be unique (case-insensitive) within the company and its organisation.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		description: 'Use this endpoint to delete a specific team by its teamId.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Use this endpoint to fetch a specific team by teamId.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Use this endpoint to search for teams belonging to a company or an organisation. If employeeId or teamId are provided, the results are further filtered to teams matching those ids.',
	},
	'teams.removeMember': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to remove an Employee from a Team. If the Employee is not currently a member of the Team, no changes are made, and the call returns '200 OK' with 'false' in the body instead of an error.",
	},
	'teams.update': {
		riskLevel: 'destructive',
		description:
			'Use this endpoint to update a Team\'s name and/or code. Both fields are optional. Any field you leave out of the request stays unchanged. To clear the code, send an empty string (""). Leaving out the code field, or sending it as null, also leaves the code unchanged.',
	},
	'vendors.activate': {
		riskLevel: 'destructive',
		description:
			'Updates the vendor state to Active, reflecting its availability in the target ERP/accounting system.',
	},
	'vendors.archive': {
		riskLevel: 'destructive',
		description: 'Archives a Vendor in Pleo by its id.',
	},
	'vendors.create': {
		riskLevel: 'destructive',
		description:
			'This endpoint has the following functions: - Create a corresponding record in Pleo for any new vendor created in the ERP/accounting system. - Create a new vendor in Pleo, without the record yet existing in the ERP/accounting system.',
	},
	'vendors.get': {
		riskLevel: 'read',
		description:
			'Retrieves a Vendor in Pleo by its id. The response describes the matching Pleo vendors resource.',
	},
	'vendors.search': {
		riskLevel: 'read',
		description:
			'Retrieves a list of vendors with filters. Results are paginated.',
	},
	'vendors.update': {
		riskLevel: 'destructive',
		description: 'Updates a Vendor for a company in Pleo.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof pleoEndpointsNested>;
