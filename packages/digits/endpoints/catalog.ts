// Generated with endpoints/operation-types.ts from Digits's OpenAPI spec:
// one entry per operation in digits-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { digitsSchemaEntry } from './openapi-schema';
import { createDigitsOperation as op } from './operations';

export const digitsEndpointsNested = {
	clientEmployees: {
		create: op('clientEmployees.create'),
		createMany: op('clientEmployees.createMany'),
		delete: op('clientEmployees.delete'),
		deleteMany: op('clientEmployees.deleteMany'),
		get: op('clientEmployees.get'),
		list: op('clientEmployees.list'),
		update: op('clientEmployees.update'),
	},
	clientEntities: {
		create: op('clientEntities.create'),
		delete: op('clientEntities.delete'),
		deleteMany: op('clientEntities.deleteMany'),
		get: op('clientEntities.get'),
		list: op('clientEntities.list'),
		update: op('clientEntities.update'),
	},
	clientPaymentInstruments: {
		create: op('clientPaymentInstruments.create'),
		delete: op('clientPaymentInstruments.delete'),
		query: op('clientPaymentInstruments.query'),
	},
	clients: {
		create: op('clients.create'),
		createMany: op('clients.createMany'),
		delete: op('clients.delete'),
		deleteMany: op('clients.deleteMany'),
		get: op('clients.get'),
		list: op('clients.list'),
		update: op('clients.update'),
	},
	commentThreads: {
		get: op('commentThreads.get'),
		list: op('commentThreads.list'),
	},
	company: {
		get: op('company.get'),
	},
	connectionSources: {
		list: op('connectionSources.list'),
		sync: op('connectionSources.sync'),
	},
	documents: {
		associate: op('documents.associate'),
		dissociate: op('documents.dissociate'),
		download: op('documents.download'),
		list: op('documents.list'),
		upload: op('documents.upload'),
	},
	entityPaymentInstruments: {
		create: op('entityPaymentInstruments.create'),
		delete: op('entityPaymentInstruments.delete'),
		query: op('entityPaymentInstruments.query'),
	},
	ledgerBills: {
		query: op('ledgerBills.query'),
	},
	ledgerCategories: {
		get: op('ledgerCategories.get'),
		list: op('ledgerCategories.list'),
	},
	ledgerDepartments: {
		get: op('ledgerDepartments.get'),
		list: op('ledgerDepartments.list'),
	},
	ledgerInvoices: {
		query: op('ledgerInvoices.query'),
	},
	ledgerLocations: {
		get: op('ledgerLocations.get'),
		list: op('ledgerLocations.list'),
	},
	ledgerParties: {
		get: op('ledgerParties.get'),
		list: op('ledgerParties.list'),
	},
	ledgerProjects: {
		get: op('ledgerProjects.get'),
		list: op('ledgerProjects.list'),
	},
	ledgerSummary: {
		get: op('ledgerSummary.get'),
	},
	ledgerTransactions: {
		get: op('ledgerTransactions.get'),
		listEntries: op('ledgerTransactions.listEntries'),
		queryEntries: op('ledgerTransactions.queryEntries'),
	},
	organization: {
		get: op('organization.get'),
		update: op('organization.update'),
	},
	organizationEmployees: {
		create: op('organizationEmployees.create'),
		delete: op('organizationEmployees.delete'),
		deleteMany: op('organizationEmployees.deleteMany'),
		get: op('organizationEmployees.get'),
		list: op('organizationEmployees.list'),
		update: op('organizationEmployees.update'),
	},
	organizationEntities: {
		create: op('organizationEntities.create'),
		delete: op('organizationEntities.delete'),
		get: op('organizationEntities.get'),
		list: op('organizationEntities.list'),
		update: op('organizationEntities.update'),
	},
	reports: {
		get: op('reports.get'),
		list: op('reports.list'),
	},
	sourceDepartments: {
		list: op('sourceDepartments.list'),
		sync: op('sourceDepartments.sync'),
	},
	sourceLocations: {
		list: op('sourceLocations.list'),
		sync: op('sourceLocations.sync'),
	},
	sourceMetrics: {
		store: op('sourceMetrics.store'),
	},
	sourceParties: {
		list: op('sourceParties.list'),
		sync: op('sourceParties.sync'),
	},
	sourceProducts: {
		list: op('sourceProducts.list'),
		sync: op('sourceProducts.sync'),
	},
	sourceProjects: {
		list: op('sourceProjects.list'),
		sync: op('sourceProjects.sync'),
	},
	sourceTransactions: {
		delete: op('sourceTransactions.delete'),
		sync: op('sourceTransactions.sync'),
		void: op('sourceTransactions.void'),
	},
	ssoAudit: {
		list: op('ssoAudit.list'),
	},
	ssoConfig: {
		get: op('ssoConfig.get'),
	},
	ssoUsers: {
		create: op('ssoUsers.create'),
		delete: op('ssoUsers.delete'),
		deleteMany: op('ssoUsers.deleteMany'),
		get: op('ssoUsers.get'),
		list: op('ssoUsers.list'),
	},
	statements: {
		getBalanceSheet: op('statements.getBalanceSheet'),
		getCashFlow: op('statements.getCashFlow'),
		getPayablesAging: op('statements.getPayablesAging'),
		getProfitAndLoss: op('statements.getProfitAndLoss'),
		getReceivablesAging: op('statements.getReceivablesAging'),
		getTrialBalance: op('statements.getTrialBalance'),
	},
	workflowBills: {
		approve: op('workflowBills.approve'),
		delete: op('workflowBills.delete'),
		get: op('workflowBills.get'),
		ingest: op('workflowBills.ingest'),
		pay: op('workflowBills.pay'),
		query: op('workflowBills.query'),
		reject: op('workflowBills.reject'),
		submit: op('workflowBills.submit'),
		sync: op('workflowBills.sync'),
		updatePaymentStatus: op('workflowBills.updatePaymentStatus'),
		void: op('workflowBills.void'),
	},
} as const;

export const digitsEndpointSchemas = {
	'clientEmployees.create': digitsSchemaEntry('clientEmployees.create'),
	'clientEmployees.createMany': digitsSchemaEntry('clientEmployees.createMany'),
	'clientEmployees.delete': digitsSchemaEntry('clientEmployees.delete'),
	'clientEmployees.deleteMany': digitsSchemaEntry('clientEmployees.deleteMany'),
	'clientEmployees.get': digitsSchemaEntry('clientEmployees.get'),
	'clientEmployees.list': digitsSchemaEntry('clientEmployees.list'),
	'clientEmployees.update': digitsSchemaEntry('clientEmployees.update'),
	'clientEntities.create': digitsSchemaEntry('clientEntities.create'),
	'clientEntities.delete': digitsSchemaEntry('clientEntities.delete'),
	'clientEntities.deleteMany': digitsSchemaEntry('clientEntities.deleteMany'),
	'clientEntities.get': digitsSchemaEntry('clientEntities.get'),
	'clientEntities.list': digitsSchemaEntry('clientEntities.list'),
	'clientEntities.update': digitsSchemaEntry('clientEntities.update'),
	'clientPaymentInstruments.create': digitsSchemaEntry(
		'clientPaymentInstruments.create',
	),
	'clientPaymentInstruments.delete': digitsSchemaEntry(
		'clientPaymentInstruments.delete',
	),
	'clientPaymentInstruments.query': digitsSchemaEntry(
		'clientPaymentInstruments.query',
	),
	'clients.create': digitsSchemaEntry('clients.create'),
	'clients.createMany': digitsSchemaEntry('clients.createMany'),
	'clients.delete': digitsSchemaEntry('clients.delete'),
	'clients.deleteMany': digitsSchemaEntry('clients.deleteMany'),
	'clients.get': digitsSchemaEntry('clients.get'),
	'clients.list': digitsSchemaEntry('clients.list'),
	'clients.update': digitsSchemaEntry('clients.update'),
	'commentThreads.get': digitsSchemaEntry('commentThreads.get'),
	'commentThreads.list': digitsSchemaEntry('commentThreads.list'),
	'company.get': digitsSchemaEntry('company.get'),
	'connectionSources.list': digitsSchemaEntry('connectionSources.list'),
	'connectionSources.sync': digitsSchemaEntry('connectionSources.sync'),
	'documents.associate': digitsSchemaEntry('documents.associate'),
	'documents.dissociate': digitsSchemaEntry('documents.dissociate'),
	'documents.download': digitsSchemaEntry('documents.download'),
	'documents.list': digitsSchemaEntry('documents.list'),
	'documents.upload': digitsSchemaEntry('documents.upload'),
	'entityPaymentInstruments.create': digitsSchemaEntry(
		'entityPaymentInstruments.create',
	),
	'entityPaymentInstruments.delete': digitsSchemaEntry(
		'entityPaymentInstruments.delete',
	),
	'entityPaymentInstruments.query': digitsSchemaEntry(
		'entityPaymentInstruments.query',
	),
	'ledgerBills.query': digitsSchemaEntry('ledgerBills.query'),
	'ledgerCategories.get': digitsSchemaEntry('ledgerCategories.get'),
	'ledgerCategories.list': digitsSchemaEntry('ledgerCategories.list'),
	'ledgerDepartments.get': digitsSchemaEntry('ledgerDepartments.get'),
	'ledgerDepartments.list': digitsSchemaEntry('ledgerDepartments.list'),
	'ledgerInvoices.query': digitsSchemaEntry('ledgerInvoices.query'),
	'ledgerLocations.get': digitsSchemaEntry('ledgerLocations.get'),
	'ledgerLocations.list': digitsSchemaEntry('ledgerLocations.list'),
	'ledgerParties.get': digitsSchemaEntry('ledgerParties.get'),
	'ledgerParties.list': digitsSchemaEntry('ledgerParties.list'),
	'ledgerProjects.get': digitsSchemaEntry('ledgerProjects.get'),
	'ledgerProjects.list': digitsSchemaEntry('ledgerProjects.list'),
	'ledgerSummary.get': digitsSchemaEntry('ledgerSummary.get'),
	'ledgerTransactions.get': digitsSchemaEntry('ledgerTransactions.get'),
	'ledgerTransactions.listEntries': digitsSchemaEntry(
		'ledgerTransactions.listEntries',
	),
	'ledgerTransactions.queryEntries': digitsSchemaEntry(
		'ledgerTransactions.queryEntries',
	),
	'organization.get': digitsSchemaEntry('organization.get'),
	'organization.update': digitsSchemaEntry('organization.update'),
	'organizationEmployees.create': digitsSchemaEntry(
		'organizationEmployees.create',
	),
	'organizationEmployees.delete': digitsSchemaEntry(
		'organizationEmployees.delete',
	),
	'organizationEmployees.deleteMany': digitsSchemaEntry(
		'organizationEmployees.deleteMany',
	),
	'organizationEmployees.get': digitsSchemaEntry('organizationEmployees.get'),
	'organizationEmployees.list': digitsSchemaEntry('organizationEmployees.list'),
	'organizationEmployees.update': digitsSchemaEntry(
		'organizationEmployees.update',
	),
	'organizationEntities.create': digitsSchemaEntry(
		'organizationEntities.create',
	),
	'organizationEntities.delete': digitsSchemaEntry(
		'organizationEntities.delete',
	),
	'organizationEntities.get': digitsSchemaEntry('organizationEntities.get'),
	'organizationEntities.list': digitsSchemaEntry('organizationEntities.list'),
	'organizationEntities.update': digitsSchemaEntry(
		'organizationEntities.update',
	),
	'reports.get': digitsSchemaEntry('reports.get'),
	'reports.list': digitsSchemaEntry('reports.list'),
	'sourceDepartments.list': digitsSchemaEntry('sourceDepartments.list'),
	'sourceDepartments.sync': digitsSchemaEntry('sourceDepartments.sync'),
	'sourceLocations.list': digitsSchemaEntry('sourceLocations.list'),
	'sourceLocations.sync': digitsSchemaEntry('sourceLocations.sync'),
	'sourceMetrics.store': digitsSchemaEntry('sourceMetrics.store'),
	'sourceParties.list': digitsSchemaEntry('sourceParties.list'),
	'sourceParties.sync': digitsSchemaEntry('sourceParties.sync'),
	'sourceProducts.list': digitsSchemaEntry('sourceProducts.list'),
	'sourceProducts.sync': digitsSchemaEntry('sourceProducts.sync'),
	'sourceProjects.list': digitsSchemaEntry('sourceProjects.list'),
	'sourceProjects.sync': digitsSchemaEntry('sourceProjects.sync'),
	'sourceTransactions.delete': digitsSchemaEntry('sourceTransactions.delete'),
	'sourceTransactions.sync': digitsSchemaEntry('sourceTransactions.sync'),
	'sourceTransactions.void': digitsSchemaEntry('sourceTransactions.void'),
	'ssoAudit.list': digitsSchemaEntry('ssoAudit.list'),
	'ssoConfig.get': digitsSchemaEntry('ssoConfig.get'),
	'ssoUsers.create': digitsSchemaEntry('ssoUsers.create'),
	'ssoUsers.delete': digitsSchemaEntry('ssoUsers.delete'),
	'ssoUsers.deleteMany': digitsSchemaEntry('ssoUsers.deleteMany'),
	'ssoUsers.get': digitsSchemaEntry('ssoUsers.get'),
	'ssoUsers.list': digitsSchemaEntry('ssoUsers.list'),
	'statements.getBalanceSheet': digitsSchemaEntry('statements.getBalanceSheet'),
	'statements.getCashFlow': digitsSchemaEntry('statements.getCashFlow'),
	'statements.getPayablesAging': digitsSchemaEntry(
		'statements.getPayablesAging',
	),
	'statements.getProfitAndLoss': digitsSchemaEntry(
		'statements.getProfitAndLoss',
	),
	'statements.getReceivablesAging': digitsSchemaEntry(
		'statements.getReceivablesAging',
	),
	'statements.getTrialBalance': digitsSchemaEntry('statements.getTrialBalance'),
	'workflowBills.approve': digitsSchemaEntry('workflowBills.approve'),
	'workflowBills.delete': digitsSchemaEntry('workflowBills.delete'),
	'workflowBills.get': digitsSchemaEntry('workflowBills.get'),
	'workflowBills.ingest': digitsSchemaEntry('workflowBills.ingest'),
	'workflowBills.pay': digitsSchemaEntry('workflowBills.pay'),
	'workflowBills.query': digitsSchemaEntry('workflowBills.query'),
	'workflowBills.reject': digitsSchemaEntry('workflowBills.reject'),
	'workflowBills.submit': digitsSchemaEntry('workflowBills.submit'),
	'workflowBills.sync': digitsSchemaEntry('workflowBills.sync'),
	'workflowBills.updatePaymentStatus': digitsSchemaEntry(
		'workflowBills.updatePaymentStatus',
	),
	'workflowBills.void': digitsSchemaEntry('workflowBills.void'),
} satisfies RequiredPluginEndpointSchemas<typeof digitsEndpointsNested>;

export const digitsEndpointMeta = {
	'clientEmployees.create': {
		riskLevel: 'destructive',
		description:
			"Create or reactivate a client employee's access to a client organization. Both the user and client organization must already exist. This operation is synchronous. If the client employee binding already exists and is active, the request fails with AlreadyExists; use Update Client Employee to fully replace access for an active employee binding. When reactivating a client employee, supplied roles are applied and access omitted from the request is not removed. Requires scope: `organization:sync`.",
	},
	'clientEmployees.createMany': {
		riskLevel: 'destructive',
		description:
			"Create or reactivate multiple client employees' access across multiple client organizations in a single request. Users and client organizations must already exist. This operation is synchronous. An entry for an already-active employee binding succeeds without changing access when the request matches existing access; otherwise, that entry fails with AlreadyExists. Use Update Client Employee to fully replace access for active employee bindings. When reactivating an employee, supplied roles are applied and access omitted from the entry is not removed. Requires scope: `organization:sync`.",
	},
	'clientEmployees.delete': {
		riskLevel: 'destructive',
		description:
			"Remove a client employee's access to a client organization. Removes the client employee binding in the client organization and entity-role bindings for that client's entities. The underlying user and affiliation/client roles are not deleted. Requires scope: `organization:sync`.",
	},
	'clientEmployees.deleteMany': {
		riskLevel: 'destructive',
		description:
			"Remove employee access across multiple client organizations by Digits-assigned user ID or caller-assigned user ID. Maximum 100 per request. Removes matching client employee bindings and entity-role bindings for those clients' entities. Underlying users and affiliation/client roles are not deleted. Requires scope: `organization:sync`.",
	},
	'clientEmployees.get': {
		riskLevel: 'read',
		description:
			'Get a single client employee within a client organization by their Digits-assigned user ID. Requires scope: `organization:sync`.',
	},
	'clientEmployees.list': {
		riskLevel: 'read',
		description:
			'List all client employees with access to a client organization. Requires scope: `organization:sync`.',
	},
	'clientEmployees.update': {
		riskLevel: 'destructive',
		description:
			"Replace a client employee's access within a client organization. The client employee binding must already exist and be active. If it does not exist or is not active, the request fails with NotFound; use Create Client Employee to create or reactivate access. This operation is synchronous and declarative: the client employee's organization role and entity-role bindings within this client organization are replaced by the request body. Requires scope: `organization:sync`.",
	},
	'clientEntities.create': {
		riskLevel: 'destructive',
		description:
			'Create a new entity within a client organization. The entity object is created synchronously, but data provisioning completes asynchronously. Requires scope: `organization:sync`.',
	},
	'clientEntities.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an entity within a client organization. Removes all employee entity-role bindings for this entity. Requires scope: `organization:sync`.',
	},
	'clientEntities.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete multiple client entities by Digits-assigned ID or caller-assigned ID. Maximum 100 per request. Removes all employee entity-role bindings for the specified entities. Requires scope: `organization:sync`.',
	},
	'clientEntities.get': {
		riskLevel: 'read',
		description:
			'Get a single entity within a client organization by its Digits-assigned ID. Requires scope: `organization:sync`.',
	},
	'clientEntities.list': {
		riskLevel: 'read',
		description:
			'List all entities within a client organization. Requires scope: `organization:sync`.',
	},
	'clientEntities.update': {
		riskLevel: 'destructive',
		description:
			'Update an entity within a client organization. Only the fields present in the request are changed; omitted fields are left untouched. Requires scope: `organization:write`.',
	},
	'clientPaymentInstruments.create': {
		riskLevel: 'destructive',
		description:
			'Create or update a payment instrument owned by a client entity. Requires scope: `organization:sync`.',
	},
	'clientPaymentInstruments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete client payment instruments by Digits-assigned or caller-assigned IDs. Unknown IDs are skipped. A deleted payment instrument becomes unavailable for any future payments; any in-flight payments continue to use it. Requires scope: `organization:sync`.',
	},
	'clientPaymentInstruments.query': {
		riskLevel: 'read',
		description:
			'Find client payment instruments by Digits-assigned or caller-assigned IDs. Requires scope: `organization:sync`.',
	},
	'clients.create': {
		riskLevel: 'destructive',
		description:
			'Provision a new client organization with one or more entities. The client and entity objects are created synchronously, but data provisioning for each entity completes asynchronously. Requires scope: `organization:sync`.',
	},
	'clients.createMany': {
		riskLevel: 'destructive',
		description:
			'Provision multiple client organizations in a single request. Maximum 100 entities total across all clients per request. Each client is created synchronously, but entity data provisioning completes asynchronously. Requires scope: `organization:sync`.',
	},
	'clients.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a client organization managed by the caller's organization. The client organization and its entities are removed. Employee bindings in the client organization and entity-role bindings on the client's entities are removed. Users are not deleted. Requires scope: `organization:sync`.",
	},
	'clients.deleteMany': {
		riskLevel: 'destructive',
		description:
			"Delete multiple client organizations by Digits-assigned ID or caller-assigned ID. Maximum 100 per request. Client organizations and their entities are removed. Employee bindings in each client organization and entity-role bindings on each client's entities are removed. Users are not deleted. Requires scope: `organization:sync`.",
	},
	'clients.get': {
		riskLevel: 'read',
		description:
			'Get a single client organization by its Digits-assigned ID. Requires an organization token. No OAuth scopes are required.',
	},
	'clients.list': {
		riskLevel: 'read',
		description:
			'List all client organizations affiliated with the organization. Requires an organization token. No OAuth scopes are required.',
	},
	'clients.update': {
		riskLevel: 'destructive',
		description:
			"Update a client organization. Only the fields present in the request are changed; omitted fields are left untouched. The client's entities are not modified. Requires scope: `organization:write`.",
	},
	'commentThreads.get': {
		riskLevel: 'read',
		description:
			'Get a single comment thread and its comments by its ID. Requires scope: `comments:read`.',
	},
	'commentThreads.list': {
		riskLevel: 'read',
		description:
			'List comment threads, including resolved threads. Requires scope: `comments:read`.',
	},
	'company.get': {
		riskLevel: 'read',
		description:
			'Read endpoint to get company information, including fiscal year start month and earliest transaction date.',
	},
	'connectionSources.list': {
		riskLevel: 'read',
		description: 'List all connection sources. Requires scope: `source:sync`.',
	},
	'connectionSources.sync': {
		riskLevel: 'write',
		description:
			'Sync endpoint to create, update, and archive connection sources. Connection sources organize transactions (for example, by bank account; or to separate bills and invoices) Labels allow seamless reference to the chart of accounts within the Ledger. Each request must include the complete set of sources for this connection. When omitted from a subsequent sync, existing sources become archived and their data remains in the ledger. Archived sources are excluded from List Sources. Syncing the same external_id again reactivates the source. Requires scope: `source:sync`.',
	},
	'documents.associate': {
		riskLevel: 'destructive',
		description:
			'Attach a document to a Digits object. `object.id` must be a lowercase UUIDv4. Digits does not verify that the object exists; an unknown ID is stored as given. Requires scope: `documents:write`.',
	},
	'documents.dissociate': {
		riskLevel: 'destructive',
		description:
			'Detach a document from a Digits object. Pass the `object.kind` and `object.id` the document was attached with; an attachment of the same ID under another kind is left in place. While the document stays visible, detaching is idempotent: if the document is not attached to the object, the document is returned unchanged. A document attached only to comments, threads, portals or agent sessions is not visible through the API. Detaching the last other object from such a document hides it. Get, Attach and Detach then return 404 for it, including a retried Detach, and List omits it. Requires scope: `documents:write`.',
	},
	'documents.download': {
		riskLevel: 'read',
		description:
			'Download the document by ID. The plugin fetches the signed file URL and returns the original file. Requires scope: `documents:read`.',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'List documents. Requires scope: `documents:read`.',
	},
	'documents.upload': {
		riskLevel: 'destructive',
		description:
			"Upload a file to an entity's documents. Send a `multipart/form-data` body with exactly one part named `file` that has a filename in its `Content-Disposition`. The file may be at most 50 MiB (52,428,800 bytes), and the whole request at most 51 MiB. The file part must not set `Content-Encoding`. Markup and script types (`text/html`, `text/xml`, `application/xml`, `text/xsl`, any `+xml` type such as SVG, and JavaScript) are rejected with 415, whether declared or detected. To skip uploading a file Digits already has, send its hex SHA-256 hash in `If-None-Match`. If the entity already has a document with that content, the existing document is returned with 200 (or 412 without the `documents:read` scope) and the body is not read. A new upload returns 201. Requires scope: `documents:write`.",
	},
	'entityPaymentInstruments.create': {
		riskLevel: 'destructive',
		description:
			"Create or update a payment instrument owned by an organization entity. The entity's first instrument becomes its default funding instrument; an existing default is never overwritten. Requires scope: `organization:sync`.",
	},
	'entityPaymentInstruments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete entity payment instruments by Digits-assigned or caller-assigned IDs. Unknown IDs are skipped. A deleted payment instrument becomes unavailable for any future payments; any in-flight payments continue to use it. Requires scope: `organization:sync`.',
	},
	'entityPaymentInstruments.query': {
		riskLevel: 'read',
		description:
			'Find entity payment instruments by Digits-assigned or caller-assigned IDs. Requires scope: `organization:sync`.',
	},
	'ledgerBills.query': {
		riskLevel: 'read',
		description:
			'Query ledger-backed bills from the published view. Requires scope: `ledger:read`.',
	},
	'ledgerCategories.get': {
		riskLevel: 'read',
		description:
			'Get a single category by its ID. Requires scope: `ledger:read`.',
	},
	'ledgerCategories.list': {
		riskLevel: 'read',
		description:
			'Fetch the full Chart of Accounts from the Ledger. Requires scope: `ledger:read`.',
	},
	'ledgerDepartments.get': {
		riskLevel: 'read',
		description:
			'Get a single ledger department by its ID. Requires scope: `ledger:read`.',
	},
	'ledgerDepartments.list': {
		riskLevel: 'read',
		description: 'List ledger departments. Requires scope: `ledger:read`.',
	},
	'ledgerInvoices.query': {
		riskLevel: 'read',
		description:
			'Query ledger-backed invoices from the published view. Requires scope: `ledger:read`.',
	},
	'ledgerLocations.get': {
		riskLevel: 'read',
		description:
			'Get a single ledger location by its ID. Requires scope: `ledger:read`.',
	},
	'ledgerLocations.list': {
		riskLevel: 'read',
		description: 'List ledger locations. Requires scope: `ledger:read`.',
	},
	'ledgerParties.get': {
		riskLevel: 'read',
		description:
			'Get a single ledger party by its ID. Requires scope: `ledger:read`.',
	},
	'ledgerParties.list': {
		riskLevel: 'read',
		description: 'List ledger parties. Requires scope: `ledger:read`.',
	},
	'ledgerProjects.get': {
		riskLevel: 'read',
		description:
			'Get a single ledger project by its ID. Requires scope: `ledger:read`.',
	},
	'ledgerProjects.list': {
		riskLevel: 'read',
		description: 'List ledger projects. Requires scope: `ledger:read`.',
	},
	'ledgerSummary.get': {
		riskLevel: 'read',
		description:
			'Get a summary of ledger transactions. Requires scope: `ledger:read`.',
	},
	'ledgerTransactions.get': {
		riskLevel: 'read',
		description:
			'Get a ledger transaction by its ID. Requires scope: `ledger:read`.',
	},
	'ledgerTransactions.listEntries': {
		riskLevel: 'read',
		description: 'List ledger entries. Requires scope: `ledger:read`.',
	},
	'ledgerTransactions.queryEntries': {
		riskLevel: 'read',
		description: 'Query ledger entries. Requires scope: `ledger:read`.',
	},
	'organization.get': {
		riskLevel: 'read',
		description:
			"Returns the caller's organization, including its Digits-assigned ID and, when set, its caller-assigned ID. Requires an organization token. No OAuth scopes are required.",
	},
	'organization.update': {
		riskLevel: 'destructive',
		description:
			"Update the caller's organization. Only the fields present in the request are changed; omitted fields are left untouched. Requires scope: `organization:write`.",
	},
	'organizationEmployees.create': {
		riskLevel: 'destructive',
		description:
			'Create, reactivate, or additively update an employee binding. The user must already exist (either provisioned via SSO or as an existing Digits user). This operation is synchronous. If the employee binding already exists and is active, the supplied access is merged in: named bindings are added or their role updated, and access omitted from the request is never removed; the required organizationRole always overwrites the current organization role. Use Update Employee to fully replace access, or Delete Employee to remove it. Requires scope: `organization:sync`.',
	},
	'organizationEmployees.delete': {
		riskLevel: 'destructive',
		description:
			"Delete an employee binding in the caller's organization. Removes all of the employee's entity-role and client-role bindings. The underlying user is not deleted. Requires scope: `organization:sync`.",
	},
	'organizationEmployees.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete multiple employee bindings by Digits-assigned user ID or caller-assigned user ID. Maximum 100 per request. Deletes matching employee bindings and removes their entity-role and client-role bindings. Underlying users are not deleted. Requires scope: `organization:sync`.',
	},
	'organizationEmployees.get': {
		riskLevel: 'read',
		description:
			'Get a single employee by their Digits-assigned ID. Requires an organization token. No OAuth scopes are required.',
	},
	'organizationEmployees.list': {
		riskLevel: 'read',
		description:
			'List all employees in the organization. Requires an organization token. No OAuth scopes are required.',
	},
	'organizationEmployees.update': {
		riskLevel: 'destructive',
		description:
			"Fully replace an employee binding. The user must already exist and have an active employee binding. The request must identify the employee by Digits-assigned ID or caller-assigned user ID, include the employee's organization role, and may include entity access (`entities` and/or `entityRole`), client access (`clients` and/or `clientRole`), or both. `entityRole` and `clientRole` are stored as employee-level defaults for future entities or client entities and are applied to current access unless explicit `entities` or `clients` entries override them. Access omitted from the request is removed. Requires scope: `organization:sync`.",
	},
	'organizationEntities.create': {
		riskLevel: 'destructive',
		description:
			'Create a new entity within the organization. The entity object is created synchronously, but data provisioning (chart of accounts, etc.) completes asynchronously. Requires scope: `organization:sync`.',
	},
	'organizationEntities.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an entity. Deleting an entity also removes all employee access bindings for that entity. Requires scope: `organization:sync`.',
	},
	'organizationEntities.get': {
		riskLevel: 'read',
		description:
			'Get a single entity by its Digits-assigned ID. Requires an organization token. No OAuth scopes are required.',
	},
	'organizationEntities.list': {
		riskLevel: 'read',
		description:
			'List all entities in the organization. Requires an organization token. No OAuth scopes are required.',
	},
	'organizationEntities.update': {
		riskLevel: 'destructive',
		description:
			'Update an entity owned by the organization. Only the fields present in the request are changed; omitted fields are left untouched. Requires scope: `organization:write`.',
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			'Get a single report by its ID. Requires scope: `reports:read`.',
	},
	'reports.list': {
		riskLevel: 'read',
		description: 'List reports. Requires scope: `reports:read`.',
	},
	'sourceDepartments.list': {
		riskLevel: 'read',
		description:
			'List the active departments saved for this source. Updates are available here immediately after a successful sync, even if they have not yet appeared in the ledger. Requires scope: `source:sync`.',
	},
	'sourceDepartments.sync': {
		riskLevel: 'write',
		description:
			'Sync the complete list of departments for this source, matching by external ID. Omitted departments become inactive; an empty list deactivates all departments for this source. Parent departments must be included in the same request. A successful response confirms that the departments were saved. Changes may take time to appear in the ledger. Requires scope: `source:sync`.',
	},
	'sourceLocations.list': {
		riskLevel: 'read',
		description:
			'List the locations provided by this source. Requires scope: `source:sync`.',
	},
	'sourceLocations.sync': {
		riskLevel: 'write',
		description:
			'Batch sync endpoint to create, update, and delete locations. Idempotence and deduplication is handled via the external_id field on each location. Requires scope: `source:sync`.',
	},
	'sourceMetrics.store': {
		riskLevel: 'write',
		description:
			'Batch endpoint to store time series metric samples. Requires scope: `source:sync`.',
	},
	'sourceParties.list': {
		riskLevel: 'read',
		description:
			'List the parties provided by this source. Requires scope: `source:sync`.',
	},
	'sourceParties.sync': {
		riskLevel: 'write',
		description:
			'Batch sync endpoint to create, update, and delete parties. Idempotence and deduplication is handled via the external_id field on each party. Requires scope: `source:sync`.',
	},
	'sourceProducts.list': {
		riskLevel: 'read',
		description:
			'List the products provided by this source. Requires scope: `source:sync`.',
	},
	'sourceProducts.sync': {
		riskLevel: 'write',
		description:
			'Batch sync endpoint to create, update, and delete products. Idempotence and deduplication is handled via the external_id field on each product. Requires scope: `source:sync`.',
	},
	'sourceProjects.list': {
		riskLevel: 'read',
		description:
			'List the projects provided by this source. Requires scope: `source:sync`.',
	},
	'sourceProjects.sync': {
		riskLevel: 'write',
		description:
			'Batch sync endpoint to create, update, and delete projects. Idempotence and deduplication is handled via the external_id field on each project. Requires scope: `source:sync`.',
	},
	'sourceTransactions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete transactions by external ID. Requires scope: `source:sync`.',
	},
	'sourceTransactions.sync': {
		riskLevel: 'destructive',
		description:
			'Batch sync endpoint to create or update transactions. Idempotence and deduplication is handled via the external_id field on each transaction. Requires scope: `source:sync`.',
	},
	'sourceTransactions.void': {
		riskLevel: 'destructive',
		description:
			'Void selected transactions linked to a bill or invoice, without cascading. Requires scope: `source:sync`.',
	},
	'ssoAudit.list': {
		riskLevel: 'read',
		description:
			'Audit all SSO users in the organization with their current client organization access. Requires scope: `user:sync`.',
	},
	'ssoConfig.get': {
		riskLevel: 'read',
		description:
			'Returns the SSO configuration for the organization. The organization must have SSO previously configured. Requires scope: `user:sync`.',
	},
	'ssoUsers.create': {
		riskLevel: 'destructive',
		description:
			'Create a new SSO user. The organization must have SSO configured. A deleted user is reactivated when recreated by the same identity provider, whether under the previous subject identifier or a new one. Recreation from a different identity provider is rejected. Returns the Digits-assigned ID and caller-assigned ID mapping. This operation is synchronous. Requires scope: `user:sync`.',
	},
	'ssoUsers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an SSO user. The organization must have SSO configured. Removes the user and their employee and entity access from the organization and its client organizations. This operation is synchronous. Requires scope: `user:sync`.',
	},
	'ssoUsers.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete multiple SSO users by Digits-assigned ID or caller-assigned ID. The organization must have SSO configured. Removes each user and their employee and entity access from the organization and its client organizations. This operation is synchronous. Requires scope: `user:sync`.',
	},
	'ssoUsers.get': {
		riskLevel: 'read',
		description:
			'Get a single SSO user by their Digits-assigned ID. The organization must have SSO configured. Requires scope: `user:sync`.',
	},
	'ssoUsers.list': {
		riskLevel: 'read',
		description:
			'List all SSO users in the organization. The organization must have SSO configured. Requires scope: `user:sync`.',
	},
	'statements.getBalanceSheet': {
		riskLevel: 'read',
		description:
			'Generate a balance sheet statement. Requires scope: `ledger:read`.',
	},
	'statements.getCashFlow': {
		riskLevel: 'read',
		description:
			'Generate a cash flow statement. Requires scope: `ledger:read`.',
	},
	'statements.getPayablesAging': {
		riskLevel: 'read',
		description:
			'Generate an accounts payable aging report. Requires scope: `ledger:read`.',
	},
	'statements.getProfitAndLoss': {
		riskLevel: 'read',
		description:
			'Generate a profit and loss statement. Requires scope: `ledger:read`.',
	},
	'statements.getReceivablesAging': {
		riskLevel: 'read',
		description:
			'Generate an accounts receivable aging report. Requires scope: `ledger:read`.',
	},
	'statements.getTrialBalance': {
		riskLevel: 'read',
		description:
			'Generate a trial balance statement. Requires scope: `ledger:read`.',
	},
	'workflowBills.approve': {
		riskLevel: 'destructive',
		description:
			'Approve one or more bills awaiting approval. Requires scope: `bills:manage`.',
	},
	'workflowBills.delete': {
		riskLevel: 'destructive',
		description:
			'Delete one or more pre-approval bills. Requires scope: `bills:manage`.',
	},
	'workflowBills.get': {
		riskLevel: 'read',
		description:
			'Get a workflow bill by its Digits-assigned ID. Requires scope: `bills:manage`.',
	},
	'workflowBills.ingest': {
		riskLevel: 'destructive',
		description:
			'Ingest one vendor bill document for asynchronous processing. Repeating an equivalent request with the same external ID returns the existing bill and attempt identities; a different request with that external ID is rejected. Requires scope: `bills:manage`.',
	},
	'workflowBills.pay': {
		riskLevel: 'destructive',
		description:
			'Pay one or more approved bills, either through Digits-managed payment rails or by recording an external/manual payment. Requires scope: `bills:manage`.',
	},
	'workflowBills.query': {
		riskLevel: 'read',
		description:
			'Query workflow bills visible to the caller. Requires scope: `bills:manage`.',
	},
	'workflowBills.reject': {
		riskLevel: 'destructive',
		description:
			'Reject one or more bills awaiting approval. Requires scope: `bills:manage`.',
	},
	'workflowBills.submit': {
		riskLevel: 'destructive',
		description:
			'Submit one or more draft bills for approval. Requires scope: `bills:manage`.',
	},
	'workflowBills.sync': {
		riskLevel: 'destructive',
		description:
			"Create or reconcile 1–100 complete workflow bills as full snapshots. An exact replay returns the same bill identities without an Accounting write; a material update follows the bill's current lifecycle and approver-access policy. Results preserve request order. Validation and payment-destination preflight finish before Accounting. Accounting commits the bill batch atomically, then Payments reconciles destinations atomically, then bill events publish. A failure in a later service does not roll back an earlier service's committed work. Webhook event identity uses the persisted whole-second bill mutation time. Two material updates to the same bill within one second can share a deduplication key and suppress the later webhook. An exact no-op replay cannot recover a missing event after the mutation has committed. Requires scope: `bills:manage`.",
	},
	'workflowBills.updatePaymentStatus': {
		riskLevel: 'destructive',
		description:
			'Report externally managed payment lifecycle updates for one or more bills. Requires scope: `bills:manage`.',
	},
	'workflowBills.void': {
		riskLevel: 'destructive',
		description:
			'Void one or more eligible bills. Requires scope: `bills:manage`.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof digitsEndpointsNested>;
