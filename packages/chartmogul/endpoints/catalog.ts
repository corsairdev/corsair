// Generated with endpoints/operation-types.ts from ChartMogul's OpenAPI spec:
// one entry per operation in chartmogul-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { chartmogulSchemaEntry } from './openapi-schema';
import { createChartMogulOperation as op } from './operations';

export const chartmogulEndpointsNested = {
	account: {
		ping: op('account.ping'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		merge: op('contacts.merge'),
		update: op('contacts.update'),
	},
	customers: {
		addContact: op('customers.addContact'),
		attributes: op('customers.attributes'),
		create: op('customers.create'),
		delete: op('customers.delete'),
		findByEmail: op('customers.findByEmail'),
		get: op('customers.get'),
		list: op('customers.list'),
		listActivities: op('customers.listActivities'),
		listInvoices: op('customers.listInvoices'),
		merge: op('customers.merge'),
		tags: op('customers.tags'),
		unmerge: op('customers.unmerge'),
		update: op('customers.update'),
	},
	invoices: {
		create: op('invoices.create'),
		createById: op('invoices.createById'),
		delete: op('invoices.delete'),
		deleteAll: op('invoices.deleteAll'),
		disable: op('invoices.disable'),
		get: op('invoices.get'),
		list: op('invoices.list'),
		update: op('invoices.update'),
		updateStatus: op('invoices.updateStatus'),
	},
	metrics: {
		getActiveAccounts: op('metrics.getActiveAccounts'),
		getActiveUsers: op('metrics.getActiveUsers'),
		getAllSubscriberChurn: op('metrics.getAllSubscriberChurn'),
		getArr: op('metrics.getArr'),
		getCmrr: op('metrics.getCmrr'),
		getFreeSubscribers: op('metrics.getFreeSubscribers'),
		getGrossMrrChurn: op('metrics.getGrossMrrChurn'),
		getGrossMrrRetention: op('metrics.getGrossMrrRetention'),
		getMrr: op('metrics.getMrr'),
		getMrrMovements: op('metrics.getMrrMovements'),
		getNetMrrChurn: op('metrics.getNetMrrChurn'),
		getNetMrrMovements: op('metrics.getNetMrrMovements'),
		getNetMrrRetention: op('metrics.getNetMrrRetention'),
		getPaidSubscriberChurn: op('metrics.getPaidSubscriberChurn'),
	},
	opportunities: {
		create: op('opportunities.create'),
		delete: op('opportunities.delete'),
		get: op('opportunities.get'),
		list: op('opportunities.list'),
		update: op('opportunities.update'),
	},
	planGroups: {
		create: op('planGroups.create'),
		delete: op('planGroups.delete'),
		get: op('planGroups.get'),
		list: op('planGroups.list'),
		listPlans: op('planGroups.listPlans'),
		update: op('planGroups.update'),
	},
	plans: {
		create: op('plans.create'),
		delete: op('plans.delete'),
		get: op('plans.get'),
		list: op('plans.list'),
		update: op('plans.update'),
	},
	sources: {
		create: op('sources.create'),
		delete: op('sources.delete'),
		get: op('sources.get'),
		importCsv: op('sources.importCsv'),
		list: op('sources.list'),
	},
	subscriptions: {
		attributes: op('subscriptions.attributes'),
		connect: op('subscriptions.connect'),
		disconnect: op('subscriptions.disconnect'),
		list: op('subscriptions.list'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
	transactions: {
		create: op('transactions.create'),
		createById: op('transactions.createById'),
		delete: op('transactions.delete'),
		disable: op('transactions.disable'),
		get: op('transactions.get'),
		update: op('transactions.update'),
	},
} as const;

export const chartmogulEndpointSchemas = {
	'account.ping': chartmogulSchemaEntry('account.ping'),
	'contacts.create': chartmogulSchemaEntry('contacts.create'),
	'contacts.delete': chartmogulSchemaEntry('contacts.delete'),
	'contacts.get': chartmogulSchemaEntry('contacts.get'),
	'contacts.list': chartmogulSchemaEntry('contacts.list'),
	'contacts.merge': chartmogulSchemaEntry('contacts.merge'),
	'contacts.update': chartmogulSchemaEntry('contacts.update'),
	'customers.addContact': chartmogulSchemaEntry('customers.addContact'),
	'customers.attributes': chartmogulSchemaEntry('customers.attributes'),
	'customers.create': chartmogulSchemaEntry('customers.create'),
	'customers.delete': chartmogulSchemaEntry('customers.delete'),
	'customers.findByEmail': chartmogulSchemaEntry('customers.findByEmail'),
	'customers.get': chartmogulSchemaEntry('customers.get'),
	'customers.list': chartmogulSchemaEntry('customers.list'),
	'customers.listActivities': chartmogulSchemaEntry('customers.listActivities'),
	'customers.listInvoices': chartmogulSchemaEntry('customers.listInvoices'),
	'customers.merge': chartmogulSchemaEntry('customers.merge'),
	'customers.tags': chartmogulSchemaEntry('customers.tags'),
	'customers.unmerge': chartmogulSchemaEntry('customers.unmerge'),
	'customers.update': chartmogulSchemaEntry('customers.update'),
	'invoices.create': chartmogulSchemaEntry('invoices.create'),
	'invoices.createById': chartmogulSchemaEntry('invoices.createById'),
	'invoices.delete': chartmogulSchemaEntry('invoices.delete'),
	'invoices.deleteAll': chartmogulSchemaEntry('invoices.deleteAll'),
	'invoices.disable': chartmogulSchemaEntry('invoices.disable'),
	'invoices.get': chartmogulSchemaEntry('invoices.get'),
	'invoices.list': chartmogulSchemaEntry('invoices.list'),
	'invoices.update': chartmogulSchemaEntry('invoices.update'),
	'invoices.updateStatus': chartmogulSchemaEntry('invoices.updateStatus'),
	'metrics.getActiveAccounts': chartmogulSchemaEntry(
		'metrics.getActiveAccounts',
	),
	'metrics.getActiveUsers': chartmogulSchemaEntry('metrics.getActiveUsers'),
	'metrics.getAllSubscriberChurn': chartmogulSchemaEntry(
		'metrics.getAllSubscriberChurn',
	),
	'metrics.getArr': chartmogulSchemaEntry('metrics.getArr'),
	'metrics.getCmrr': chartmogulSchemaEntry('metrics.getCmrr'),
	'metrics.getFreeSubscribers': chartmogulSchemaEntry(
		'metrics.getFreeSubscribers',
	),
	'metrics.getGrossMrrChurn': chartmogulSchemaEntry('metrics.getGrossMrrChurn'),
	'metrics.getGrossMrrRetention': chartmogulSchemaEntry(
		'metrics.getGrossMrrRetention',
	),
	'metrics.getMrr': chartmogulSchemaEntry('metrics.getMrr'),
	'metrics.getMrrMovements': chartmogulSchemaEntry('metrics.getMrrMovements'),
	'metrics.getNetMrrChurn': chartmogulSchemaEntry('metrics.getNetMrrChurn'),
	'metrics.getNetMrrMovements': chartmogulSchemaEntry(
		'metrics.getNetMrrMovements',
	),
	'metrics.getNetMrrRetention': chartmogulSchemaEntry(
		'metrics.getNetMrrRetention',
	),
	'metrics.getPaidSubscriberChurn': chartmogulSchemaEntry(
		'metrics.getPaidSubscriberChurn',
	),
	'opportunities.create': chartmogulSchemaEntry('opportunities.create'),
	'opportunities.delete': chartmogulSchemaEntry('opportunities.delete'),
	'opportunities.get': chartmogulSchemaEntry('opportunities.get'),
	'opportunities.list': chartmogulSchemaEntry('opportunities.list'),
	'opportunities.update': chartmogulSchemaEntry('opportunities.update'),
	'planGroups.create': chartmogulSchemaEntry('planGroups.create'),
	'planGroups.delete': chartmogulSchemaEntry('planGroups.delete'),
	'planGroups.get': chartmogulSchemaEntry('planGroups.get'),
	'planGroups.list': chartmogulSchemaEntry('planGroups.list'),
	'planGroups.listPlans': chartmogulSchemaEntry('planGroups.listPlans'),
	'planGroups.update': chartmogulSchemaEntry('planGroups.update'),
	'plans.create': chartmogulSchemaEntry('plans.create'),
	'plans.delete': chartmogulSchemaEntry('plans.delete'),
	'plans.get': chartmogulSchemaEntry('plans.get'),
	'plans.list': chartmogulSchemaEntry('plans.list'),
	'plans.update': chartmogulSchemaEntry('plans.update'),
	'sources.create': chartmogulSchemaEntry('sources.create'),
	'sources.delete': chartmogulSchemaEntry('sources.delete'),
	'sources.get': chartmogulSchemaEntry('sources.get'),
	'sources.importCsv': chartmogulSchemaEntry('sources.importCsv'),
	'sources.list': chartmogulSchemaEntry('sources.list'),
	'subscriptions.attributes': chartmogulSchemaEntry('subscriptions.attributes'),
	'subscriptions.connect': chartmogulSchemaEntry('subscriptions.connect'),
	'subscriptions.disconnect': chartmogulSchemaEntry('subscriptions.disconnect'),
	'subscriptions.list': chartmogulSchemaEntry('subscriptions.list'),
	'tasks.create': chartmogulSchemaEntry('tasks.create'),
	'tasks.delete': chartmogulSchemaEntry('tasks.delete'),
	'tasks.get': chartmogulSchemaEntry('tasks.get'),
	'tasks.list': chartmogulSchemaEntry('tasks.list'),
	'tasks.update': chartmogulSchemaEntry('tasks.update'),
	'transactions.create': chartmogulSchemaEntry('transactions.create'),
	'transactions.createById': chartmogulSchemaEntry('transactions.createById'),
	'transactions.delete': chartmogulSchemaEntry('transactions.delete'),
	'transactions.disable': chartmogulSchemaEntry('transactions.disable'),
	'transactions.get': chartmogulSchemaEntry('transactions.get'),
	'transactions.update': chartmogulSchemaEntry('transactions.update'),
} satisfies RequiredPluginEndpointSchemas<typeof chartmogulEndpointsNested>;

export const chartmogulEndpointMeta = {
	'account.ping': {
		riskLevel: 'read',
		description: 'Check API credentials. ChartMogul GET /v1/ping.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description: 'Create a Contact. ChartMogul POST /v1/contacts.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Contact. ChartMogul DELETE /v1/contacts/{contact_uuid}.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Contact. ChartMogul GET /v1/contacts/{contact_uuid}.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List Contacts. ChartMogul GET /v1/contacts.',
	},
	'contacts.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Merge Contacts. ChartMogul POST /v1/contacts/{contact_uuid_into}/merge/{contact_uuid_from}.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Update a Contact. ChartMogul PATCH /v1/contacts/{contact_uuid}.',
	},
	'customers.addContact': {
		riskLevel: 'write',
		description:
			'Add a Contact to Customer. ChartMogul POST /v1/customers/{customer_uuid}/contacts.',
	},
	'customers.attributes': {
		riskLevel: 'write',
		description:
			'Add Custom Attributes to a Customer. ChartMogul POST /v1/customers/{customer_uuid}/attributes/custom.',
	},
	'customers.create': {
		riskLevel: 'write',
		description: 'Create a Customer. ChartMogul POST /v1/customers.',
	},
	'customers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Customer. ChartMogul DELETE /v1/customers/{customer_uuid}.',
	},
	'customers.findByEmail': {
		riskLevel: 'read',
		description:
			'List Customers by Email. ChartMogul GET /v1/customers/search.',
	},
	'customers.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Customer. ChartMogul GET /v1/customers/{customer_uuid}.',
	},
	'customers.list': {
		riskLevel: 'read',
		description: 'List Customers. ChartMogul GET /v1/customers.',
	},
	'customers.listActivities': {
		riskLevel: 'read',
		description:
			'List Customer Activities. ChartMogul GET /v1/customers/{customer_uuid}/activities.',
	},
	'customers.listInvoices': {
		riskLevel: 'read',
		description:
			'List Customer’s Invoices. ChartMogul GET /v1/import/customers/{customer_uuid}/invoices.',
	},
	'customers.merge': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Merge Customers. ChartMogul POST /v1/customers/merges.',
	},
	'customers.tags': {
		riskLevel: 'write',
		description:
			'Add Tags to a Customer. ChartMogul POST /v1/customers/{customer_uuid}/attributes/tags.',
	},
	'customers.unmerge': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unmerge Customers. ChartMogul POST /v1/customers/unmerges.',
	},
	'customers.update': {
		riskLevel: 'write',
		description:
			'Update a Customer. ChartMogul PATCH /v1/customers/{customer_uuid}.',
	},
	'invoices.create': {
		riskLevel: 'write',
		description:
			'Import Invoices. ChartMogul POST /v1/import/customers/{customer_uuid}/invoices.',
	},
	'invoices.createById': {
		riskLevel: 'write',
		description:
			'Import Invoices by External ID. ChartMogul POST /v1/import/invoices.',
	},
	'invoices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Invoice. ChartMogul DELETE /v1/invoices/{invoice_uuid}.',
	},
	'invoices.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete All Customer’s Invoices. ChartMogul DELETE /v1/data_sources/{data_source_uuid}/customers/{customer_uuid}/invoices.',
	},
	'invoices.disable': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Disable an Invoice. ChartMogul PATCH /v1/invoices/{invoice_uuid}/disabled_state.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description:
			'Retrieve an Invoice. ChartMogul GET /v1/invoices/{invoice_uuid}.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'List Invoices. ChartMogul GET /v1/invoices.',
	},
	'invoices.update': {
		riskLevel: 'write',
		description:
			'Update an Invoice. ChartMogul PATCH /v1/invoices/{invoice_uuid}.',
	},
	'invoices.updateStatus': {
		riskLevel: 'write',
		description:
			'Update an Invoice Status. ChartMogul PUT /v1/data_sources/{data_source_uuid}/invoices/{invoice_external_id}/status.',
	},
	'metrics.getActiveAccounts': {
		riskLevel: 'read',
		description: 'Active Accounts. ChartMogul GET /v2/metrics/active_accounts.',
	},
	'metrics.getActiveUsers': {
		riskLevel: 'read',
		description: 'Active Users. ChartMogul GET /v2/metrics/active_users.',
	},
	'metrics.getAllSubscriberChurn': {
		riskLevel: 'read',
		description:
			'All Subscriber Churn Rate. ChartMogul GET /v2/metrics/all_subscriber_churn.',
	},
	'metrics.getArr': {
		riskLevel: 'read',
		description: 'ARR. ChartMogul GET /v2/metrics/arr.',
	},
	'metrics.getCmrr': {
		riskLevel: 'read',
		description: 'CMRR. ChartMogul GET /v2/metrics/cmrr.',
	},
	'metrics.getFreeSubscribers': {
		riskLevel: 'read',
		description:
			'Free Subscribers. ChartMogul GET /v2/metrics/free_subscribers.',
	},
	'metrics.getGrossMrrChurn': {
		riskLevel: 'read',
		description:
			'Gross MRR Churn Rate. ChartMogul GET /v2/metrics/gross_mrr_churn.',
	},
	'metrics.getGrossMrrRetention': {
		riskLevel: 'read',
		description:
			'Gross MRR Retention. ChartMogul GET /v2/metrics/gross_mrr_retention.',
	},
	'metrics.getMrr': {
		riskLevel: 'read',
		description: 'MRR. ChartMogul GET /v2/metrics/mrr.',
	},
	'metrics.getMrrMovements': {
		riskLevel: 'read',
		description: 'MRR Movements. ChartMogul GET /v2/metrics/mrr_movements.',
	},
	'metrics.getNetMrrChurn': {
		riskLevel: 'read',
		description:
			'Net MRR Churn Rate. ChartMogul GET /v2/metrics/net_mrr_churn.',
	},
	'metrics.getNetMrrMovements': {
		riskLevel: 'read',
		description:
			'Net MRR Movements. ChartMogul GET /v2/metrics/net_mrr_movements.',
	},
	'metrics.getNetMrrRetention': {
		riskLevel: 'read',
		description:
			'Net MRR Retention. ChartMogul GET /v2/metrics/net_mrr_retention.',
	},
	'metrics.getPaidSubscriberChurn': {
		riskLevel: 'read',
		description:
			'Paid Subscriber Churn Rate. ChartMogul GET /v2/metrics/paid_subscriber_churn.',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description: 'Create an Opportunity. ChartMogul POST /v1/opportunities.',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Opportunity. ChartMogul DELETE /v1/opportunities/{opportunity_uuid}.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description:
			'Retrieve an Opportunity. ChartMogul GET /v1/opportunities/{opportunity_uuid}.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description: 'List Opportunities. ChartMogul GET /v1/opportunities.',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description:
			'Update an Opportunity. ChartMogul PATCH /v1/opportunities/{opportunity_uuid}.',
	},
	'planGroups.create': {
		riskLevel: 'write',
		description: 'Create a Plan Group. ChartMogul POST /v1/plan_groups.',
	},
	'planGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Plan Group. ChartMogul DELETE /v1/plan_groups/{plan_group_uuid}.',
	},
	'planGroups.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Plan Group. ChartMogul GET /v1/plan_groups/{plan_group_uuid}.',
	},
	'planGroups.list': {
		riskLevel: 'read',
		description: 'List Plan Groups. ChartMogul GET /v1/plan_groups.',
	},
	'planGroups.listPlans': {
		riskLevel: 'read',
		description:
			'List Plans in a Plan Group. ChartMogul GET /v1/plan_groups/{plan_group_uuid}/plans.',
	},
	'planGroups.update': {
		riskLevel: 'write',
		description:
			'Update a Plan Group. ChartMogul PATCH /v1/plan_groups/{plan_group_uuid}.',
	},
	'plans.create': {
		riskLevel: 'write',
		description: 'Create a Plan. ChartMogul POST /v1/plans.',
	},
	'plans.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Plan. ChartMogul DELETE /v1/plans/{plan_uuid}.',
	},
	'plans.get': {
		riskLevel: 'read',
		description: 'Retrieve a Plan. ChartMogul GET /v1/plans/{plan_uuid}.',
	},
	'plans.list': {
		riskLevel: 'read',
		description: 'List Plans. ChartMogul GET /v1/plans.',
	},
	'plans.update': {
		riskLevel: 'write',
		description: 'Update a Plan. ChartMogul PATCH /v1/plans/{plan_uuid}.',
	},
	'sources.create': {
		riskLevel: 'write',
		description: 'Create a Source. ChartMogul POST /v1/data_sources.',
	},
	'sources.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Source. ChartMogul DELETE /v1/data_sources/{data_source_uuid}.',
	},
	'sources.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Source. ChartMogul GET /v1/data_sources/{data_source_uuid}.',
	},
	'sources.importCsv': {
		riskLevel: 'write',
		description:
			'Import CSV into a Source. ChartMogul POST /v1/data_sources/{data_source_uuid}/uploads/.',
	},
	'sources.list': {
		riskLevel: 'read',
		description: 'List Sources. ChartMogul GET /v1/data_sources.',
	},
	'subscriptions.attributes': {
		riskLevel: 'write',
		description:
			'Add Custom Attributes to a Subscription. ChartMogul POST /v1/subscriptions/{subscription_uuid}/attributes/custom.',
	},
	'subscriptions.connect': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Connect Subscriptions. ChartMogul POST /v1/customers/{customer_uuid}/connect_subscriptions.',
	},
	'subscriptions.disconnect': {
		riskLevel: 'write',
		description:
			'Disconnect Subscriptions. ChartMogul POST /v1/customers/{customer_uuid}/disconnect_subscriptions.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List Customer Subscriptions. ChartMogul GET /v1/customers/{customer_uuid}/subscriptions.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create a Task. ChartMogul POST /v1/tasks.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Task. ChartMogul DELETE /v1/tasks/{task_uuid}.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Retrieve a Task. ChartMogul GET /v1/tasks/{task_uuid}.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List Tasks. ChartMogul GET /v1/tasks.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update a Task. ChartMogul PATCH /v1/tasks/{task_uuid}.',
	},
	'transactions.create': {
		riskLevel: 'write',
		description:
			'Create a Transaction. ChartMogul POST /v1/import/invoices/{invoice_uuid}/transactions.',
	},
	'transactions.createById': {
		riskLevel: 'write',
		description:
			'Create a Transaction by External ID. ChartMogul POST /v1/import/transactions.',
	},
	'transactions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a Transaction. ChartMogul DELETE /v1/transactions/{transaction_uuid}.',
	},
	'transactions.disable': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Disable a Transaction. ChartMogul PATCH /v1/transactions/{transaction_uuid}/disabled_state.',
	},
	'transactions.get': {
		riskLevel: 'read',
		description:
			'Retrieve a Transaction. ChartMogul GET /v1/transactions/{transaction_uuid}.',
	},
	'transactions.update': {
		riskLevel: 'write',
		description:
			'Update a Transaction. ChartMogul PATCH /v1/transactions/{transaction_uuid}.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof chartmogulEndpointsNested
>;
