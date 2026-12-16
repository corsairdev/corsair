// Generated with endpoints/operation-types.ts from the Zendesk Sell Core API reference:
// one entry per operation in zendesksell-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zendesksellSchemaEntry } from './openapi-schema';
import { createZendeskSellOperation as op } from './operations';

export const zendesksellEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	associatedContacts: {
		create: op('associatedContacts.create'),
		delete: op('associatedContacts.delete'),
		list: op('associatedContacts.list'),
	},
	callOutcomes: {
		list: op('callOutcomes.list'),
	},
	calls: {
		create: op('calls.create'),
		delete: op('calls.delete'),
		downloadRecording: op('calls.downloadRecording'),
		get: op('calls.get'),
		list: op('calls.list'),
		update: op('calls.update'),
	},
	collaborations: {
		create: op('collaborations.create'),
		delete: op('collaborations.delete'),
		get: op('collaborations.get'),
		list: op('collaborations.list'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
		upsert: op('contacts.upsert'),
	},
	customFields: {
		list: op('customFields.list'),
	},
	dealSources: {
		create: op('dealSources.create'),
		delete: op('dealSources.delete'),
		get: op('dealSources.get'),
		list: op('dealSources.list'),
		update: op('dealSources.update'),
	},
	dealUnqualifiedReasons: {
		create: op('dealUnqualifiedReasons.create'),
		delete: op('dealUnqualifiedReasons.delete'),
		get: op('dealUnqualifiedReasons.get'),
		list: op('dealUnqualifiedReasons.list'),
		update: op('dealUnqualifiedReasons.update'),
	},
	deals: {
		create: op('deals.create'),
		delete: op('deals.delete'),
		get: op('deals.get'),
		list: op('deals.list'),
		update: op('deals.update'),
		upsert: op('deals.upsert'),
	},
	documents: {
		download: op('documents.download'),
		get: op('documents.get'),
		list: op('documents.list'),
	},
	leadConversions: {
		create: op('leadConversions.create'),
		list: op('leadConversions.list'),
	},
	leadSources: {
		create: op('leadSources.create'),
		delete: op('leadSources.delete'),
		get: op('leadSources.get'),
		list: op('leadSources.list'),
		update: op('leadSources.update'),
	},
	leadUnqualifiedReasons: {
		list: op('leadUnqualifiedReasons.list'),
	},
	leads: {
		create: op('leads.create'),
		delete: op('leads.delete'),
		get: op('leads.get'),
		list: op('leads.list'),
		update: op('leads.update'),
		upsert: op('leads.upsert'),
	},
	lineItems: {
		create: op('lineItems.create'),
		delete: op('lineItems.delete'),
		get: op('lineItems.get'),
		list: op('lineItems.list'),
		update: op('lineItems.update'),
	},
	lossReasons: {
		create: op('lossReasons.create'),
		delete: op('lossReasons.delete'),
		get: op('lossReasons.get'),
		list: op('lossReasons.list'),
		update: op('lossReasons.update'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		get: op('notes.get'),
		list: op('notes.list'),
		update: op('notes.update'),
	},
	orders: {
		create: op('orders.create'),
		delete: op('orders.delete'),
		get: op('orders.get'),
		list: op('orders.list'),
		update: op('orders.update'),
	},
	pipelines: {
		list: op('pipelines.list'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
	},
	sequenceEnrollments: {
		create: op('sequenceEnrollments.create'),
		finishForResource: op('sequenceEnrollments.finishForResource'),
		get: op('sequenceEnrollments.get'),
		list: op('sequenceEnrollments.list'),
		update: op('sequenceEnrollments.update'),
	},
	sequences: {
		list: op('sequences.list'),
	},
	stages: {
		list: op('stages.list'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
	textMessages: {
		get: op('textMessages.get'),
		list: op('textMessages.list'),
	},
	users: {
		get: op('users.get'),
		getCurrent: op('users.getCurrent'),
		list: op('users.list'),
	},
	visitOutcomes: {
		list: op('visitOutcomes.list'),
	},
	visits: {
		list: op('visits.list'),
	},
} as const;

export const zendesksellEndpointSchemas = {
	'account.get': zendesksellSchemaEntry('account.get'),
	'associatedContacts.create': zendesksellSchemaEntry(
		'associatedContacts.create',
	),
	'associatedContacts.delete': zendesksellSchemaEntry(
		'associatedContacts.delete',
	),
	'associatedContacts.list': zendesksellSchemaEntry('associatedContacts.list'),
	'callOutcomes.list': zendesksellSchemaEntry('callOutcomes.list'),
	'calls.create': zendesksellSchemaEntry('calls.create'),
	'calls.delete': zendesksellSchemaEntry('calls.delete'),
	'calls.downloadRecording': zendesksellSchemaEntry('calls.downloadRecording'),
	'calls.get': zendesksellSchemaEntry('calls.get'),
	'calls.list': zendesksellSchemaEntry('calls.list'),
	'calls.update': zendesksellSchemaEntry('calls.update'),
	'collaborations.create': zendesksellSchemaEntry('collaborations.create'),
	'collaborations.delete': zendesksellSchemaEntry('collaborations.delete'),
	'collaborations.get': zendesksellSchemaEntry('collaborations.get'),
	'collaborations.list': zendesksellSchemaEntry('collaborations.list'),
	'contacts.create': zendesksellSchemaEntry('contacts.create'),
	'contacts.delete': zendesksellSchemaEntry('contacts.delete'),
	'contacts.get': zendesksellSchemaEntry('contacts.get'),
	'contacts.list': zendesksellSchemaEntry('contacts.list'),
	'contacts.update': zendesksellSchemaEntry('contacts.update'),
	'contacts.upsert': zendesksellSchemaEntry('contacts.upsert'),
	'customFields.list': zendesksellSchemaEntry('customFields.list'),
	'dealSources.create': zendesksellSchemaEntry('dealSources.create'),
	'dealSources.delete': zendesksellSchemaEntry('dealSources.delete'),
	'dealSources.get': zendesksellSchemaEntry('dealSources.get'),
	'dealSources.list': zendesksellSchemaEntry('dealSources.list'),
	'dealSources.update': zendesksellSchemaEntry('dealSources.update'),
	'dealUnqualifiedReasons.create': zendesksellSchemaEntry(
		'dealUnqualifiedReasons.create',
	),
	'dealUnqualifiedReasons.delete': zendesksellSchemaEntry(
		'dealUnqualifiedReasons.delete',
	),
	'dealUnqualifiedReasons.get': zendesksellSchemaEntry(
		'dealUnqualifiedReasons.get',
	),
	'dealUnqualifiedReasons.list': zendesksellSchemaEntry(
		'dealUnqualifiedReasons.list',
	),
	'dealUnqualifiedReasons.update': zendesksellSchemaEntry(
		'dealUnqualifiedReasons.update',
	),
	'deals.create': zendesksellSchemaEntry('deals.create'),
	'deals.delete': zendesksellSchemaEntry('deals.delete'),
	'deals.get': zendesksellSchemaEntry('deals.get'),
	'deals.list': zendesksellSchemaEntry('deals.list'),
	'deals.update': zendesksellSchemaEntry('deals.update'),
	'deals.upsert': zendesksellSchemaEntry('deals.upsert'),
	'documents.download': zendesksellSchemaEntry('documents.download'),
	'documents.get': zendesksellSchemaEntry('documents.get'),
	'documents.list': zendesksellSchemaEntry('documents.list'),
	'leadConversions.create': zendesksellSchemaEntry('leadConversions.create'),
	'leadConversions.list': zendesksellSchemaEntry('leadConversions.list'),
	'leadSources.create': zendesksellSchemaEntry('leadSources.create'),
	'leadSources.delete': zendesksellSchemaEntry('leadSources.delete'),
	'leadSources.get': zendesksellSchemaEntry('leadSources.get'),
	'leadSources.list': zendesksellSchemaEntry('leadSources.list'),
	'leadSources.update': zendesksellSchemaEntry('leadSources.update'),
	'leadUnqualifiedReasons.list': zendesksellSchemaEntry(
		'leadUnqualifiedReasons.list',
	),
	'leads.create': zendesksellSchemaEntry('leads.create'),
	'leads.delete': zendesksellSchemaEntry('leads.delete'),
	'leads.get': zendesksellSchemaEntry('leads.get'),
	'leads.list': zendesksellSchemaEntry('leads.list'),
	'leads.update': zendesksellSchemaEntry('leads.update'),
	'leads.upsert': zendesksellSchemaEntry('leads.upsert'),
	'lineItems.create': zendesksellSchemaEntry('lineItems.create'),
	'lineItems.delete': zendesksellSchemaEntry('lineItems.delete'),
	'lineItems.get': zendesksellSchemaEntry('lineItems.get'),
	'lineItems.list': zendesksellSchemaEntry('lineItems.list'),
	'lineItems.update': zendesksellSchemaEntry('lineItems.update'),
	'lossReasons.create': zendesksellSchemaEntry('lossReasons.create'),
	'lossReasons.delete': zendesksellSchemaEntry('lossReasons.delete'),
	'lossReasons.get': zendesksellSchemaEntry('lossReasons.get'),
	'lossReasons.list': zendesksellSchemaEntry('lossReasons.list'),
	'lossReasons.update': zendesksellSchemaEntry('lossReasons.update'),
	'notes.create': zendesksellSchemaEntry('notes.create'),
	'notes.delete': zendesksellSchemaEntry('notes.delete'),
	'notes.get': zendesksellSchemaEntry('notes.get'),
	'notes.list': zendesksellSchemaEntry('notes.list'),
	'notes.update': zendesksellSchemaEntry('notes.update'),
	'orders.create': zendesksellSchemaEntry('orders.create'),
	'orders.delete': zendesksellSchemaEntry('orders.delete'),
	'orders.get': zendesksellSchemaEntry('orders.get'),
	'orders.list': zendesksellSchemaEntry('orders.list'),
	'orders.update': zendesksellSchemaEntry('orders.update'),
	'pipelines.list': zendesksellSchemaEntry('pipelines.list'),
	'products.create': zendesksellSchemaEntry('products.create'),
	'products.delete': zendesksellSchemaEntry('products.delete'),
	'products.get': zendesksellSchemaEntry('products.get'),
	'products.list': zendesksellSchemaEntry('products.list'),
	'products.update': zendesksellSchemaEntry('products.update'),
	'sequenceEnrollments.create': zendesksellSchemaEntry(
		'sequenceEnrollments.create',
	),
	'sequenceEnrollments.finishForResource': zendesksellSchemaEntry(
		'sequenceEnrollments.finishForResource',
	),
	'sequenceEnrollments.get': zendesksellSchemaEntry('sequenceEnrollments.get'),
	'sequenceEnrollments.list': zendesksellSchemaEntry(
		'sequenceEnrollments.list',
	),
	'sequenceEnrollments.update': zendesksellSchemaEntry(
		'sequenceEnrollments.update',
	),
	'sequences.list': zendesksellSchemaEntry('sequences.list'),
	'stages.list': zendesksellSchemaEntry('stages.list'),
	'tags.create': zendesksellSchemaEntry('tags.create'),
	'tags.delete': zendesksellSchemaEntry('tags.delete'),
	'tags.get': zendesksellSchemaEntry('tags.get'),
	'tags.list': zendesksellSchemaEntry('tags.list'),
	'tags.update': zendesksellSchemaEntry('tags.update'),
	'tasks.create': zendesksellSchemaEntry('tasks.create'),
	'tasks.delete': zendesksellSchemaEntry('tasks.delete'),
	'tasks.get': zendesksellSchemaEntry('tasks.get'),
	'tasks.list': zendesksellSchemaEntry('tasks.list'),
	'tasks.update': zendesksellSchemaEntry('tasks.update'),
	'textMessages.get': zendesksellSchemaEntry('textMessages.get'),
	'textMessages.list': zendesksellSchemaEntry('textMessages.list'),
	'users.get': zendesksellSchemaEntry('users.get'),
	'users.getCurrent': zendesksellSchemaEntry('users.getCurrent'),
	'users.list': zendesksellSchemaEntry('users.list'),
	'visitOutcomes.list': zendesksellSchemaEntry('visitOutcomes.list'),
	'visits.list': zendesksellSchemaEntry('visits.list'),
} satisfies RequiredPluginEndpointSchemas<typeof zendesksellEndpointsNested>;

export const zendesksellEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Retrieve account details in the connected Sell account.',
	},
	'associatedContacts.create': {
		riskLevel: 'write',
		description:
			'Creates a deal’s associated contact and its role. If the specified deal or contact does not exist, the request will return an error.',
	},
	'associatedContacts.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a deal’s associated contact. If a deal with the supplied unique identifier does not exist, it returns an error. This operation cannot be undone.',
	},
	'associatedContacts.list': {
		riskLevel: 'read',
		description: 'Returns all deal associated contacts.',
	},
	'callOutcomes.list': {
		riskLevel: 'read',
		description:
			'Returns all call outcomes available to the user, according to the parameters provided. Call outcomes are always sorted by id in ascending order.',
	},
	'calls.create': {
		riskLevel: 'write',
		description: 'Create a Call in the connected Sell account.',
	},
	'calls.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing call. If the specified call does not exist, this query returns an error. This operation cannot be undone.',
	},
	'calls.downloadRecording': {
		riskLevel: 'read',
		description:
			'Download the audio for a recorded call using its numeric Sell call ID.',
	},
	'calls.get': {
		riskLevel: 'read',
		description:
			'Returns a single call available to the user, according to the unique call ID provided. If the specified call does not exist, this query returns an error.',
	},
	'calls.list': {
		riskLevel: 'read',
		description:
			'Returns all calls available to the user, according to the parameters provided. Calls are always sorted by made_at in descending order.',
	},
	'calls.update': {
		riskLevel: 'write',
		description:
			'Updates an existing call. For calls created using Sell Voice, you can only update the following properties: - summary - outcome_id - duration - phone_number - incoming - missed - made_at - external_id.',
	},
	'collaborations.create': {
		riskLevel: 'destructive',
		description:
			'Create a new collaboration and associate it with one of the resources listed below: - Leads - Contacts - SalesAccounts - Deals.',
	},
	'collaborations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing collaboration. If the collaboration ID does not exist, this request will return an error. This operation cannot be undone.',
	},
	'collaborations.get': {
		riskLevel: 'read',
		description:
			'Returns a single collaboration available to the user, according to the unique collaboration ID provided. If the collaboration ID does not exist, this request will return an error.',
	},
	'collaborations.list': {
		riskLevel: 'read',
		description:
			'Returns all collaborations available to the user, according to the parameters provided.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Create a new contact. A contact may represent a single individual or an organization.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing contact. If the specified contact does not exist, the request will return an error. This operation cannot be undone.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Returns a single contact available to the user, according to the unique contact ID provided. If the specified contact does not exist, the request will return an error.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Returns all contacts available to the user according to the parameters provided.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			"Updates contact information. If the specified contact does not exist, the request will return an error. Notice When updating contact tags, you need to provide all tags. Any missing tag will be removed from a contact's tags. Providing tags replaces the entire tag set.",
	},
	'contacts.upsert': {
		riskLevel: 'destructive',
		description:
			'Create a new contact or update an existing, based on a value of a filter or a set of filters. At least a single filter - query parameter - is required. If no parameters are present, the request will return an error. Behaviour: 1. If multiple contacts match a set of filters, the request will return an error - 409. 2. If a single contact matches, then the existing contact is updated 3. If none matches the query, a new contact is created Notice Use Upsert API, instead of Create or Update, to avoid creating unwanted, duplicated records. Also very useful if you want Sell to carry external system ids - stored as custom fields.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Returns all custom fields associated with the specified resource type.',
	},
	'dealSources.create': {
		riskLevel: 'write',
		description: "Creates a new source. Source's name must be unique.",
	},
	'dealSources.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing source. If the specified source does not exist, the request will return an error. This operation cannot be undone.',
	},
	'dealSources.get': {
		riskLevel: 'read',
		description:
			'Returns a single source available to the user by the provided id. If a source with the supplied unique identifier does not exist it returns an error.',
	},
	'dealSources.list': {
		riskLevel: 'read',
		description:
			'Returns all deal sources available to the user according to the parameters provided.',
	},
	'dealSources.update': {
		riskLevel: 'write',
		description:
			"Updates source information. If the specified source does not exist, the request will return an error. If you want to update a source, you must make sure source's name is unique.",
	},
	'dealUnqualifiedReasons.create': {
		riskLevel: 'write',
		description:
			"Create a new deal unqualified reason. Unqualified reason's name must be unique.",
	},
	'dealUnqualifiedReasons.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing unqualified reason. If the reason with supplied unique identifier does not exist it returns an error. This operation cannot be undone.',
	},
	'dealUnqualifiedReasons.get': {
		riskLevel: 'read',
		description:
			'Returns a single unqualified reason available to the user by the provided id. If a unqualified reason with the supplied unique identifier does not exist, it returns an error.',
	},
	'dealUnqualifiedReasons.list': {
		riskLevel: 'read',
		description:
			'Returns all deal unqualified reasons available to the user according to the parameters provided.',
	},
	'dealUnqualifiedReasons.update': {
		riskLevel: 'write',
		description:
			'Updates a unqualified reason information. If the specified unqualified reason does not exist, the request will return an error. If you want to update unqualified reason you must make sure name of the reason is unique.',
	},
	'deals.create': {
		riskLevel: 'write',
		description: 'Create a deal in the connected Sell account.',
	},
	'deals.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing deal and remove all of the associated contacts from the deal in a single call. If the specified deal does not exist, the request will return an error. This operation cannot be undone.',
	},
	'deals.get': {
		riskLevel: 'read',
		description:
			'Returns a single deal available to the user, according to the unique deal ID provided. If the specified deal does not exist, the request will return an error.',
	},
	'deals.list': {
		riskLevel: 'read',
		description:
			'Returns all deals available to the user according to the parameters provided.',
	},
	'deals.update': {
		riskLevel: 'destructive',
		description:
			'Updates deal information. If the specified deal does not exist, the request will return an error. Note: In order to modify tags used on a record, you need to supply the entire set. tags are replaced every time they are used in a request. Providing tags replaces the entire tag set.',
	},
	'deals.upsert': {
		riskLevel: 'destructive',
		description:
			'Create a new deal or update an existing, based on a value of a filter or a set of filters. At least a single filter - query parameter - is required. If no parameters are present, the request will return an error. Behaviour: 1. If multiple deals match a set of filters, the request will return an error - 409. 2. If a single deal matches, then the existing deal is updated 3. If none matches the query, a new deal is created Notice Use Upsert API, instead of Create or Update, to avoid creating unwanted, duplicated records. Also very useful if you want Sell to carry external system ids - stored as custom fields.',
	},
	'documents.download': {
		riskLevel: 'read',
		description:
			'Get a fresh document link from Sell and return the file content as bytes. The signed link stays inside the plugin.',
	},
	'documents.get': {
		riskLevel: 'read',
		description:
			'Returns a single document available to the user, according to the unique document ID provided. If the docuemnt ID does not exist, this request will return an error. To download file content, use the link provided in request response: bash.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'Returns all docuements attached to the specific resource, according to the parameters provided.',
	},
	'leadConversions.create': {
		riskLevel: 'destructive',
		description:
			'Converts a lead to an individual and/or an organization and/or a deal and returns created lead conversion record. After successful conversion all activities associated with the converted lead are attached to newly created contacts and/or deal asynchronously with minimal delay. The lead conversion is about converting a lead into a contact and - optionally - creating a deal for the created contacts. Lead can be converted to an individual or an organization or both. Possible scenarios: 1. If a lead has specified last_name, an individual is created as a result of the conversion. 2. If a lead has specified organization_name, an organization is created as a result of the conversion. 3. If both last_name and organization_name fields are specified, lead will be converted to an individual and an organization.',
	},
	'leadConversions.list': {
		riskLevel: 'read',
		description:
			'Returns all lead conversions available to the user according to the provided parameters. Records are sorted in descending order by lead conversion ID. They can be paginated by page or cursor param. The usage of the page param is limited up to number _50_. In order to fetch further records you should use cursor param. A link with specified cursor is provided in the response under meta section as next_page. The link is always present if only there are subsequent records available. It is possible to retrieve specific conversion by ID of the converted lead or by IDs of the created objects by providing one of the parameters: lead_id, individual_id, organization_id or deal_id.',
	},
	'leadSources.create': {
		riskLevel: 'write',
		description: "Creates a new source. Source's name must be unique.",
	},
	'leadSources.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing source. If the specified source does not exist, the request will return an error. This operation cannot be undone.',
	},
	'leadSources.get': {
		riskLevel: 'read',
		description:
			'Returns a single source available to the user by the provided id. If a source with the supplied unique identifier does not exist it returns an error.',
	},
	'leadSources.list': {
		riskLevel: 'read',
		description:
			'Returns all lead sources available to the user according to the parameters provided.',
	},
	'leadSources.update': {
		riskLevel: 'write',
		description:
			"Updates source information. If the specified source does not exist, the request will return an error. If you want to update a source, you must make sure source's name is unique.",
	},
	'leadUnqualifiedReasons.list': {
		riskLevel: 'read',
		description:
			'Returns all lead unqualified reasons available to the user according to the parameters provided.',
	},
	'leads.create': {
		riskLevel: 'write',
		description:
			'Creates a new lead. A lead may represent a single individual or an organization.',
	},
	'leads.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing lead. If the specified lead does not exist, this query returns an error. This operation cannot be undone.',
	},
	'leads.get': {
		riskLevel: 'read',
		description:
			'Returns a single lead available to the user, according to the unique lead ID provided. If the specified lead does not exist, this query returns an error.',
	},
	'leads.list': {
		riskLevel: 'read',
		description: 'Parameters in the connected Sell account.',
	},
	'leads.update': {
		riskLevel: 'destructive',
		description:
			'Updates lead information. If the specified lead does not exist, this query returns an error. In order to modify tags, you need to supply the entire set of tags. tags are replaced every time they are used in a request. Providing tags replaces the entire tag set.',
	},
	'leads.upsert': {
		riskLevel: 'destructive',
		description:
			'Create a new lead or update an existing, based on a value of a filter or a set of filters. At least a single filter - query parameter - is required. If no parameters are present, the request will return an error. Behaviour: 1. If multiple leads match a set of filters, the request will return an error - 409. 2. If a single lead matches, then the existing lead is updated 3. If none matches the query, a new lead is created Notice Use Upsert API, instead of Create or Update, to avoid creating unwanted, duplicated records. Also very useful if you want Sell to carry external system ids - stored as custom fields.',
	},
	'lineItems.create': {
		riskLevel: 'destructive',
		description:
			"Adds a new line item to an existing order. Line items correspond to products in the catalog, so first you must create products. Because products allow defining different prices in different currencies, when creating a line item, the parameter currency is required. If request does not specify value nor variation, we'll assume variation is 0 (no markup), and set value to the price of the product. Price is picked based on the provided currency. If either value or variation is provided, the other value is computed based on the price from the product. You can also specify both, in which case we do no calculations. In all cases, we do check that the value is obtained from the price by applying the markup equal to variation. We also check that variation is within max_discount and max_markup, if these are set for the product.",
	},
	'lineItems.delete': {
		riskLevel: 'destructive',
		description:
			"Remove an order's line item. This operation cannot be undone.",
	},
	'lineItems.get': {
		riskLevel: 'read',
		description:
			'Returns a single line item of an order, according to the unique line item ID provided.',
	},
	'lineItems.list': {
		riskLevel: 'read',
		description: 'Returns all line items associated to order.',
	},
	'lineItems.update': {
		riskLevel: 'destructive',
		description: 'Updates a line item associated with the order.',
	},
	'lossReasons.create': {
		riskLevel: 'write',
		description: "Create a new loss reason. Loss reason's name must be unique.",
	},
	'lossReasons.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing loss reason. If the reason with supplied unique identifier does not exist it returns an error. This operation cannot be undone.',
	},
	'lossReasons.get': {
		riskLevel: 'read',
		description:
			'Returns a single loss reason available to the user by the provided id. If a loss reason with the supplied unique identifier does not exist, it returns an error.',
	},
	'lossReasons.list': {
		riskLevel: 'read',
		description:
			'Returns all deal loss reasons available to the user according to the parameters provided.',
	},
	'lossReasons.update': {
		riskLevel: 'write',
		description:
			'Updates a loss reason information. If the specified loss reason does not exist, the request will return an error. If you want to update loss reason you must make sure name of the reason is unique.',
	},
	'notes.create': {
		riskLevel: 'write',
		description:
			'Create a new note and associate it with one of the resources listed below: - Leads - Contacts - Deals.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing note. If the note ID does not exist, this request will return an error. This operation cannot be undone.',
	},
	'notes.get': {
		riskLevel: 'read',
		description:
			'Returns a single note available to the user, according to the unique note ID provided. If the note ID does not exist, this request will return an error.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'Returns all notes available to the user, according to the parameters provided.',
	},
	'notes.update': {
		riskLevel: 'destructive',
		description:
			'Updates note information. If the note ID does not exist, this request will return an error. Providing tags replaces the entire tag set.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description: 'Create an order in the connected Sell account.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing order and remove all of the associated line items in a single call. If the specified order does not exist, the request will return an error. This operation cannot be undone.',
	},
	'orders.get': {
		riskLevel: 'read',
		description:
			'Returns a single order available to the user, according to the unique order ID provided. If the specified order does not exist, the request will return an error.',
	},
	'orders.list': {
		riskLevel: 'read',
		description:
			'Returns all orders available to the user according to the parameters provided.',
	},
	'orders.update': {
		riskLevel: 'destructive',
		description:
			'Updates order information. If the specified order does not exist, the request will return an error.',
	},
	'pipelines.list': {
		riskLevel: 'read',
		description:
			'Returns all pipelines available to the user, according to the parameters provided.',
	},
	'products.create': {
		riskLevel: 'write',
		description:
			'Create a new product. Products can be created only by an account administrator.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing product from the catalog. Existing orders and line items are not affected. If the specified product does not exist, the request will return an error. This operation cannot be undone. Products can be removed only by an account administrator.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Returns a single product, according to the unique product ID provided. If the specified product does not exist, the request will return an error.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'Returns all products from the catalog according to the parameters provided.',
	},
	'products.update': {
		riskLevel: 'destructive',
		description: 'Parameters in the connected Sell account.',
	},
	'sequenceEnrollments.create': {
		riskLevel: 'destructive',
		description: 'Create a sequence enrollment in the connected Sell account.',
	},
	'sequenceEnrollments.finishForResource': {
		riskLevel: 'destructive',
		description:
			'Finishes ongoing sequence enrollments for a given resource (e.g. lead). Behaviour based on sequence_ids param: - sequence_ids is specified -> only these sequences will be finished for given resource. - sequence_ids is empty or null or not specified -> all sequences will be finished for given resource.',
	},
	'sequenceEnrollments.get': {
		riskLevel: 'read',
		description:
			'Returns a single enrollment available to the user, according to the unique enrollment identifier provided. If the specified enrollment does not exist, the request will return an error.',
	},
	'sequenceEnrollments.list': {
		riskLevel: 'read',
		description:
			'Returns all sequence enrollments available to the user according to the parameters provided.',
	},
	'sequenceEnrollments.update': {
		riskLevel: 'destructive',
		description:
			'Updates enrollment information. You can only change the state of enrollment. When enrollment is active you can choose to finish the enrollment by setting state to finished When enrollment is blocked you can choose to resume the enrollment by setting state to active.',
	},
	'sequences.list': {
		riskLevel: 'read',
		description:
			'Returns all sequences available to the user according to the parameters provided.',
	},
	'stages.list': {
		riskLevel: 'read',
		description:
			'Returns all stages available to the user, according to the parameters provided.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			"Creates a new tag. Notice the tag's name must be unique within the scope of the resource_type.",
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes an existing tag. If the specified tag is assigned to any resource, we will remove this tag from all such resources. If the specified tag does not exist, this query will return an error. This operation cannot be undone.',
	},
	'tags.get': {
		riskLevel: 'read',
		description:
			'Returns a single tag available to the user according to the unique ID provided. If the specified tag does not exist, this query will return an error.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Returns all tags available to the user, according to the parameters provided.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			"Updates a tag's information. If the specified tag does not exist, this query will return an error. Notice if you want to update a tag, you must make sure the tag's name is unique within the scope of the specified resource.",
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Creates a new task. You can create either a floating task or create a related task and associate it with one of the resource types below: - Leads - Contacts - Deals The remind_at date must be set earlier than the due_date attribute. Note that while you can specify different timezones in datetime fields during task creation, this functionality is not supported in the Search API. The Search API does not permit the use of different timezones in tasks.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing task. If the specified task does not exist, this query will return an error. This operation cannot be undone.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Returns a single task available to the user according to the unique task ID provided. If the specified task does not exist, this query will return an error.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Returns all tasks available to the user, according to the parameters provided. If you ask for tasks without any parameter provided Sell API will return you both floating and related tasks. Although you can narrow the search set to either of them via query parameters.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Updates task information. If the specified task does not exist, this query will return an error.',
	},
	'textMessages.get': {
		riskLevel: 'read',
		description:
			'Returns a single text message available to the user, according to the unique text message ID provided. If the specified text message does not exist, this query returns an error.',
	},
	'textMessages.list': {
		riskLevel: 'read',
		description: 'Returns Text Messages, according to the parameters provided.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Returns a single user according to the unique user ID provided. If the specified user does not exist, this query returns an error.',
	},
	'users.getCurrent': {
		riskLevel: 'read',
		description:
			'Returns a single authenticating user, according to the authentication credentials provided.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Returns all users, according to the parameters provided.',
	},
	'visitOutcomes.list': {
		riskLevel: 'read',
		description:
			'Returns all visits outcomes available to the user, according to the parameters provided.',
	},
	'visits.list': {
		riskLevel: 'read',
		description:
			'Returns all visits available to the user, according to the parameters provided.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zendesksellEndpointsNested
>;
