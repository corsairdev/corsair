// Generated with endpoints/operation-types.ts from Domo's OpenAPI spec:
// one entry per operation in domo-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { domoSchemaEntry } from './openapi-schema';
import { createDomoOperation as op } from './operations';

export const domoEndpointsNested = {
	accountTypes: {
		get: op('accountTypes.get'),
		list: op('accountTypes.list'),
	},
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		update: op('accounts.update'),
	},
	activity: {
		list: op('activity.list'),
	},
	cards: {
		addDrillView: op('cards.addDrillView'),
		createChart: op('cards.createChart'),
		get: op('cards.get'),
		getChartDefinition: op('cards.getChartDefinition'),
		getDrillProperties: op('cards.getDrillProperties'),
		list: op('cards.list'),
		updateChartDefinition: op('cards.updateChartDefinition'),
	},
	datasetPolicies: {
		create: op('datasetPolicies.create'),
		delete: op('datasetPolicies.delete'),
		get: op('datasetPolicies.get'),
		list: op('datasetPolicies.list'),
		update: op('datasetPolicies.update'),
	},
	datasets: {
		create: op('datasets.create'),
		delete: op('datasets.delete'),
		exportCsv: op('datasets.exportCsv'),
		get: op('datasets.get'),
		importCsv: op('datasets.importCsv'),
		list: op('datasets.list'),
		query: op('datasets.query'),
		update: op('datasets.update'),
	},
	groupUsers: {
		add: op('groupUsers.add'),
		list: op('groupUsers.list'),
		remove: op('groupUsers.remove'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	jsonDatasets: {
		create: op('jsonDatasets.create'),
		importRows: op('jsonDatasets.importRows'),
	},
	pageCollections: {
		create: op('pageCollections.create'),
		delete: op('pageCollections.delete'),
		list: op('pageCollections.list'),
		update: op('pageCollections.update'),
	},
	pages: {
		create: op('pages.create'),
		delete: op('pages.delete'),
		get: op('pages.get'),
		list: op('pages.list'),
		update: op('pages.update'),
	},
	projectLists: {
		create: op('projectLists.create'),
		delete: op('projectLists.delete'),
		get: op('projectLists.get'),
		list: op('projectLists.list'),
		update: op('projectLists.update'),
	},
	projectMembers: {
		list: op('projectMembers.list'),
		update: op('projectMembers.update'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	streamExecutions: {
		abort: op('streamExecutions.abort'),
		commit: op('streamExecutions.commit'),
		create: op('streamExecutions.create'),
		get: op('streamExecutions.get'),
		list: op('streamExecutions.list'),
		uploadPart: op('streamExecutions.uploadPart'),
	},
	streams: {
		create: op('streams.create'),
		delete: op('streams.delete'),
		get: op('streams.get'),
		list: op('streams.list'),
		search: op('streams.search'),
		update: op('streams.update'),
	},
	taskAttachments: {
		delete: op('taskAttachments.delete'),
		list: op('taskAttachments.list'),
	},
	tasks: {
		create: op('tasks.create'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		listByList: op('tasks.listByList'),
		update: op('tasks.update'),
	},
	users: {
		create: op('users.create'),
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
} as const;

export const domoEndpointSchemas = {
	'accountTypes.get': domoSchemaEntry('accountTypes.get'),
	'accountTypes.list': domoSchemaEntry('accountTypes.list'),
	'accounts.create': domoSchemaEntry('accounts.create'),
	'accounts.delete': domoSchemaEntry('accounts.delete'),
	'accounts.get': domoSchemaEntry('accounts.get'),
	'accounts.list': domoSchemaEntry('accounts.list'),
	'accounts.update': domoSchemaEntry('accounts.update'),
	'activity.list': domoSchemaEntry('activity.list'),
	'cards.addDrillView': domoSchemaEntry('cards.addDrillView'),
	'cards.createChart': domoSchemaEntry('cards.createChart'),
	'cards.get': domoSchemaEntry('cards.get'),
	'cards.getChartDefinition': domoSchemaEntry('cards.getChartDefinition'),
	'cards.getDrillProperties': domoSchemaEntry('cards.getDrillProperties'),
	'cards.list': domoSchemaEntry('cards.list'),
	'cards.updateChartDefinition': domoSchemaEntry('cards.updateChartDefinition'),
	'datasetPolicies.create': domoSchemaEntry('datasetPolicies.create'),
	'datasetPolicies.delete': domoSchemaEntry('datasetPolicies.delete'),
	'datasetPolicies.get': domoSchemaEntry('datasetPolicies.get'),
	'datasetPolicies.list': domoSchemaEntry('datasetPolicies.list'),
	'datasetPolicies.update': domoSchemaEntry('datasetPolicies.update'),
	'datasets.create': domoSchemaEntry('datasets.create'),
	'datasets.delete': domoSchemaEntry('datasets.delete'),
	'datasets.exportCsv': domoSchemaEntry('datasets.exportCsv'),
	'datasets.get': domoSchemaEntry('datasets.get'),
	'datasets.importCsv': domoSchemaEntry('datasets.importCsv'),
	'datasets.list': domoSchemaEntry('datasets.list'),
	'datasets.query': domoSchemaEntry('datasets.query'),
	'datasets.update': domoSchemaEntry('datasets.update'),
	'groupUsers.add': domoSchemaEntry('groupUsers.add'),
	'groupUsers.list': domoSchemaEntry('groupUsers.list'),
	'groupUsers.remove': domoSchemaEntry('groupUsers.remove'),
	'groups.create': domoSchemaEntry('groups.create'),
	'groups.delete': domoSchemaEntry('groups.delete'),
	'groups.get': domoSchemaEntry('groups.get'),
	'groups.list': domoSchemaEntry('groups.list'),
	'groups.update': domoSchemaEntry('groups.update'),
	'jsonDatasets.create': domoSchemaEntry('jsonDatasets.create'),
	'jsonDatasets.importRows': domoSchemaEntry('jsonDatasets.importRows'),
	'pageCollections.create': domoSchemaEntry('pageCollections.create'),
	'pageCollections.delete': domoSchemaEntry('pageCollections.delete'),
	'pageCollections.list': domoSchemaEntry('pageCollections.list'),
	'pageCollections.update': domoSchemaEntry('pageCollections.update'),
	'pages.create': domoSchemaEntry('pages.create'),
	'pages.delete': domoSchemaEntry('pages.delete'),
	'pages.get': domoSchemaEntry('pages.get'),
	'pages.list': domoSchemaEntry('pages.list'),
	'pages.update': domoSchemaEntry('pages.update'),
	'projectLists.create': domoSchemaEntry('projectLists.create'),
	'projectLists.delete': domoSchemaEntry('projectLists.delete'),
	'projectLists.get': domoSchemaEntry('projectLists.get'),
	'projectLists.list': domoSchemaEntry('projectLists.list'),
	'projectLists.update': domoSchemaEntry('projectLists.update'),
	'projectMembers.list': domoSchemaEntry('projectMembers.list'),
	'projectMembers.update': domoSchemaEntry('projectMembers.update'),
	'projects.create': domoSchemaEntry('projects.create'),
	'projects.delete': domoSchemaEntry('projects.delete'),
	'projects.get': domoSchemaEntry('projects.get'),
	'projects.list': domoSchemaEntry('projects.list'),
	'projects.update': domoSchemaEntry('projects.update'),
	'streamExecutions.abort': domoSchemaEntry('streamExecutions.abort'),
	'streamExecutions.commit': domoSchemaEntry('streamExecutions.commit'),
	'streamExecutions.create': domoSchemaEntry('streamExecutions.create'),
	'streamExecutions.get': domoSchemaEntry('streamExecutions.get'),
	'streamExecutions.list': domoSchemaEntry('streamExecutions.list'),
	'streamExecutions.uploadPart': domoSchemaEntry('streamExecutions.uploadPart'),
	'streams.create': domoSchemaEntry('streams.create'),
	'streams.delete': domoSchemaEntry('streams.delete'),
	'streams.get': domoSchemaEntry('streams.get'),
	'streams.list': domoSchemaEntry('streams.list'),
	'streams.search': domoSchemaEntry('streams.search'),
	'streams.update': domoSchemaEntry('streams.update'),
	'taskAttachments.delete': domoSchemaEntry('taskAttachments.delete'),
	'taskAttachments.list': domoSchemaEntry('taskAttachments.list'),
	'tasks.create': domoSchemaEntry('tasks.create'),
	'tasks.get': domoSchemaEntry('tasks.get'),
	'tasks.list': domoSchemaEntry('tasks.list'),
	'tasks.listByList': domoSchemaEntry('tasks.listByList'),
	'tasks.update': domoSchemaEntry('tasks.update'),
	'users.create': domoSchemaEntry('users.create'),
	'users.get': domoSchemaEntry('users.get'),
	'users.list': domoSchemaEntry('users.list'),
	'users.update': domoSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof domoEndpointsNested>;

export const domoEndpointMeta = {
	'accountTypes.get': {
		riskLevel: 'read',
		description:
			'Retrieve the details of an account type. This includes information on the properties required to create an Account of this type.',
	},
	'accountTypes.list': {
		riskLevel: 'read',
		description:
			'Get a list of all Account Types for which the user has permissions.',
	},
	'accounts.create': {
		riskLevel: 'destructive',
		description:
			'When creating an Account, you must specify the Account Type properties. The Account Type properties are different, depending on the type of Account you are trying to create. To retrieve which Account Type properties to specify, use the GET /v1/accounts/account-types/{ACCOUNT_TYPE_ID} endpoint.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an Account from your Domo instance. Warning This is destructive and cannot be reversed.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description: 'Retrieves the details of an existing account.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Get a list of all Accounts for which the user has permissions.',
	},
	'accounts.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified Account’s metadata as well as the Account’s Type properties.',
	},
	'activity.list': {
		riskLevel: 'read',
		description: 'Retrieves activity log entries.',
	},
	'cards.addDrillView': {
		riskLevel: 'destructive',
		description: 'Adds a new drill view definition to an existing Card.',
	},
	'cards.createChart': {
		riskLevel: 'destructive',
		description:
			'Create a new Card to visualize data from an existing DataSet.',
	},
	'cards.get': {
		riskLevel: 'read',
		description:
			'Retrieve a card by the content URN returned by the card list.',
	},
	'cards.getChartDefinition': {
		riskLevel: 'read',
		description: 'Retrieves the definition for an existing chart Card.',
	},
	'cards.getDrillProperties': {
		riskLevel: 'read',
		description: 'Retrieves drill views of a Card.',
	},
	'cards.list': {
		riskLevel: 'read',
		description:
			'Get a list of Cards for which the user has permission. Use `limit` in conjunction with `offset` for pagination.',
	},
	'cards.updateChartDefinition': {
		riskLevel: 'destructive',
		description: 'Updates definition of an existing chart Card.',
	},
	'datasetPolicies.create': {
		riskLevel: 'destructive',
		description:
			'Create a PDP policy for user and or group access to data within a DataSet. Users and groups must exist before creating PDP policy. The number of characters for the list of values for a single PDP policy, including a delimiter character for each value, must be less than 255 characters.',
	},
	'datasetPolicies.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a PDP policy on a DataSet in your Domo instance. Warning This is destructive and cannot be reversed.',
	},
	'datasetPolicies.get': {
		riskLevel: 'read',
		description:
			'Retrieve a policy from a DataSet within Domo. A DataSet is required for a PDP policy to exist.',
	},
	'datasetPolicies.list': {
		riskLevel: 'read',
		description:
			'List the Personalized Data Permission (PDP) policies for a specified DataSet.',
	},
	'datasetPolicies.update': {
		riskLevel: 'destructive',
		description:
			'Update the specific PDP policy for a DataSet by providing values to parameters passed. The number of characters for the list of values for a single PDP policy, including a delimiter character for each value, must be less than 255 characters.',
	},
	'datasets.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new DataSet in your Domo instance. Once a DataSet has been created, data can be imported into the DataSet.',
	},
	'datasets.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a DataSet from your Domo instance. This can be done for all DataSets, not just those created through the API. Warning This is destructive and cannot be reversed.',
	},
	'datasets.exportCsv': {
		riskLevel: 'read',
		description:
			'Export data from a DataSet in your Domo instance. Data types will be exported as they are currently stored in the dataset. In addition, the only supported export type is CSV.',
	},
	'datasets.get': {
		riskLevel: 'read',
		description: 'Retrieves the details of an existing DataSet.',
	},
	'datasets.importCsv': {
		riskLevel: 'destructive',
		description:
			'Import data into a DataSet in your Domo instance. You can replace everything or append new data.',
	},
	'datasets.list': {
		riskLevel: 'read',
		description: 'Get a list of all DataSets in your Domo instance.',
	},
	'datasets.query': {
		riskLevel: 'read',
		description: 'Queries the data in an existing Domo DataSet.',
	},
	'datasets.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified DataSet’s metadata by providing values to parameters passed. Appending _Data_ To import additional rows into an existing DataSet, use the DataSet Import endpoint or the Simple API (https://developer.domo.com/portal/d984e2fec9b18-import-data-into-data-set).',
	},
	'groupUsers.add': {
		riskLevel: 'destructive',
		description: 'Add user to a group in your Domo instance.',
	},
	'groupUsers.list': {
		riskLevel: 'read',
		description: 'List the users in a group in your Domo instance.',
	},
	'groupUsers.remove': {
		riskLevel: 'destructive',
		description: 'Remove a user from a group in your Domo instance.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description: 'Creates a new group in your Domo instance.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a group from your Domo instance. Warning This is destructive and cannot be reversed.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Retrieves the details of an existing group.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'Get a list of all groups in your Domo instance.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified group by providing values to parameters passed. Any parameter left out of the request will cause the specific group’s attribute to remain unchanged.',
	},
	'jsonDatasets.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new DataSet in your Domo instance. Once the DataSet has been created, data can then be imported into the DataSet.',
	},
	'jsonDatasets.importRows': {
		riskLevel: 'destructive',
		description:
			'Imports data into an already existing DataSet in your Domo instance.',
	},
	'pageCollections.create': {
		riskLevel: 'destructive',
		description: 'Create a page collection for the specified Domo resource.',
	},
	'pageCollections.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a page collection from your Domo instance. Warning This is destructive and cannot be reversed.',
	},
	'pageCollections.list': {
		riskLevel: 'read',
		description: 'Retrieve a page collection for the specified Domo resource.',
	},
	'pageCollections.update': {
		riskLevel: 'destructive',
		description: 'Update a page collection for the specified Domo resource.',
	},
	'pages.create': {
		riskLevel: 'destructive',
		description: 'Creates a new page in your Domo instance.',
	},
	'pages.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a page from your Domo instance. Warning This is destructive and cannot be reversed.',
	},
	'pages.get': {
		riskLevel: 'read',
		description: 'Retrieves the details of an existing page.',
	},
	'pages.list': {
		riskLevel: 'read',
		description: 'Get a list of all pages in your Domo instance.',
	},
	'pages.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified page by providing values to parameters passed. Any parameter left out of the request will cause the specific page’s attribute to remain unchanged. Also, collections cannot be added or removed via this endpoint, only reordered. Giving access to a user or group will also cause that user or group to have access to the parent page (if the page is a subpage). Moving a page by updating the parentId will also cause everyone with access to the page to have access to the new parent page.',
	},
	'projectLists.create': {
		riskLevel: 'destructive',
		description: 'Creates a new list within the given project id.',
	},
	'projectLists.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a list from your Domo instance. Warning This is destructive and cannot be reversed.',
	},
	'projectLists.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of an individual list given a project id and a list id.',
	},
	'projectLists.list': {
		riskLevel: 'read',
		description: 'Retrieves all lists available within a given project id.',
	},
	'projectLists.update': {
		riskLevel: 'destructive',
		description:
			'Update the details of a list given an existing project id and list id.',
	},
	'projectMembers.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of ids of the users that are members of the given project id.',
	},
	'projectMembers.update': {
		riskLevel: 'destructive',
		description: 'Update the members of a given project id.',
	},
	'projects.create': {
		riskLevel: 'destructive',
		description: 'Create a new project in your Domo instance.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a project from your Domo instance. Warning This is destructive and cannot be reversed.',
	},
	'projects.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of an individual existing project given a project id. Use the special project ID `me` to return your personal project.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of all projects that the client scope has access to.',
	},
	'projects.update': {
		riskLevel: 'destructive',
		description:
			'Updates attributes of an existing project in your Domo instance. The following properties are read-only and cannot be updated with this request: - `id` - `members` - `createdBy` - `createdDate`.',
	},
	'streamExecutions.abort': {
		riskLevel: 'destructive',
		description:
			'If needed during an execution, aborts an entire Stream execution. Best Practice To abort the current stream execution within request, simply identify the Stream’s ID within the request.',
	},
	'streamExecutions.commit': {
		riskLevel: 'destructive',
		description:
			'Commits stream execution to import combined set of data parts that have been successfully uploaded. Known Limitation By default, the Stream API only supports the ability to execute a commit every 15 minutes. For valid use cases, contact Domo Support if you would like to execute commits more frequently than 15 minutes.',
	},
	'streamExecutions.create': {
		riskLevel: 'destructive',
		description:
			'When you’re ready to upload data to your DataSet via a Stream, you first tell Domo that you’re ready to start sending data by creating an Execution.',
	},
	'streamExecutions.get': {
		riskLevel: 'read',
		description:
			'Import data into a DataSet in your Domo instance. This request will replace the data currently in the DataSet. Known Limitation The only supported content type is currently CSV format. Best Practice To upload data in CSV format, the Domo specification used for representing data grids in CSV format closely follows the RFC standard for CSV (RFC-4180). For more details on correct CSV formatting, click here.',
	},
	'streamExecutions.list': {
		riskLevel: 'read',
		description:
			'Returns all Stream Execution objects that meet argument criteria from original request.',
	},
	'streamExecutions.uploadPart': {
		riskLevel: 'destructive',
		description:
			'Creates a data part within the Stream execution to upload chunks of rows to the DataSet. The calling client should keep track of parts and order them accordingly in an increasing sequence. If a part upload fails, retry the upload as all parts must be present before committing the stream execution. Best Practice Parts can be uploaded simultaneously in separate threads assuming that each part has a distinct part ID and is ordered correctly. To reduce upload time, compress each data as a gzip file (application/gzip).',
	},
	'streams.create': {
		riskLevel: 'destructive',
		description:
			'When creating a Stream, specify the DataSet properties (name and description) and as a convenience, the create Stream API will create a DataSet for you. Streams support both append and replace import methods, as well as Upsert. In order to create an Upsert dataset you must specify the Upsert key column(s) in keyColumnNames and set updateMethod to APPEND. Limitation The StreamAPI currently only allows you to import data to a DataSet created via the Stream API. For example, it is currently not supported to import data to a DataSet created by a Domo Connector.',
	},
	'streams.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a Stream from your Domo instance. This does not a delete the associated DataSet. Warning This is destructive and cannot be reversed.',
	},
	'streams.get': {
		riskLevel: 'read',
		description: 'Retrieves the details of an existing stream.',
	},
	'streams.list': {
		riskLevel: 'read',
		description:
			'Get a list of all Streams for which the user has view permissions.',
	},
	'streams.search': {
		riskLevel: 'read',
		description:
			'Returns all Stream objects that meet argument criteria from original request.',
	},
	'streams.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified Stream’s metadata by providing values to parameters passed.',
	},
	'taskAttachments.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes an attachment from your task. Warning This is destructive and cannot be reversed.',
	},
	'taskAttachments.list': {
		riskLevel: 'read',
		description:
			'Retrieve details about all of the attachments belonging to a particular task.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description: 'Add a task to a project list.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Retrieves an individual task from a given project id and list id.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'Retrieves all tasks from a given project id.',
	},
	'tasks.listByList': {
		riskLevel: 'read',
		description: 'Retrieves all tasks from a given project id and list id.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Update the details of a task given an existing project id, list id, and task id.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Creates a new user in your Domo instance.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieves the details of an existing user.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Get a list of all users in your Domo instance.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified user by providing values to parameters passed. Any parameter left out of the request will cause the specific user’s attribute to remain unchanged. Known Limitation Currently all user fields are required.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof domoEndpointsNested>;
