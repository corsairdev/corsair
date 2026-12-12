// Generated with endpoints/operation-types.ts from Surecontact's OpenAPI spec:
// one entry per operation in surecontact-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { surecontactSchemaEntry } from './openapi-schema';
import { createSurecontactOperation as op } from './operations';

export const surecontactEndpointsNested = {
	automations: {
		get: op('automations.get'),
		list: op('automations.list'),
	},
	campaigns: {
		countRecipients: op('campaigns.countRecipients'),
		create: op('campaigns.create'),
		delete: op('campaigns.delete'),
		deleteMany: op('campaigns.deleteMany'),
		duplicate: op('campaigns.duplicate'),
		estimateRecipients: op('campaigns.estimateRecipients'),
		get: op('campaigns.get'),
		getProgress: op('campaigns.getProgress'),
		list: op('campaigns.list'),
		listContacts: op('campaigns.listContacts'),
		listRecipients: op('campaigns.listRecipients'),
		preview: op('campaigns.preview'),
		update: op('campaigns.update'),
	},
	companies: {
		archive: op('companies.archive'),
		create: op('companies.create'),
		createNote: op('companies.createNote'),
		delete: op('companies.delete'),
		get: op('companies.get'),
		linkContact: op('companies.linkContact'),
		linkContacts: op('companies.linkContacts'),
		list: op('companies.list'),
		listContacts: op('companies.listContacts'),
		listDeals: op('companies.listDeals'),
		listNotes: op('companies.listNotes'),
		listTasks: op('companies.listTasks'),
		setPrimaryContact: op('companies.setPrimaryContact'),
		unarchive: op('companies.unarchive'),
		unlinkContact: op('companies.unlinkContact'),
		update: op('companies.update'),
	},
	companyCustomFields: {
		get: op('companyCustomFields.get'),
		list: op('companyCustomFields.list'),
	},
	companyNotes: {
		delete: op('companyNotes.delete'),
		get: op('companyNotes.get'),
		update: op('companyNotes.update'),
	},
	contactActivities: {
		get: op('contactActivities.get'),
	},
	contactNotes: {
		delete: op('contactNotes.delete'),
		get: op('contactNotes.get'),
		update: op('contactNotes.update'),
	},
	contacts: {
		attachLists: op('contacts.attachLists'),
		attachTags: op('contacts.attachTags'),
		createActivity: op('contacts.createActivity'),
		createNote: op('contacts.createNote'),
		delete: op('contacts.delete'),
		detachLists: op('contacts.detachLists'),
		detachTags: op('contacts.detachTags'),
		findOrCreate: op('contacts.findOrCreate'),
		get: op('contacts.get'),
		getByEmail: op('contacts.getByEmail'),
		identify: op('contacts.identify'),
		linkCompanies: op('contacts.linkCompanies'),
		list: op('contacts.list'),
		listActivities: op('contacts.listActivities'),
		listNotes: op('contacts.listNotes'),
		resendDoubleOptIn: op('contacts.resendDoubleOptIn'),
		startAutomation: op('contacts.startAutomation'),
		update: op('contacts.update'),
		updateStatus: op('contacts.updateStatus'),
		upsert: op('contacts.upsert'),
	},
	customFields: {
		get: op('customFields.get'),
		list: op('customFields.list'),
	},
	dealNotes: {
		delete: op('dealNotes.delete'),
		get: op('dealNotes.get'),
		update: op('dealNotes.update'),
	},
	deals: {
		attachCompanies: op('deals.attachCompanies'),
		attachContacts: op('deals.attachContacts'),
		create: op('deals.create'),
		createNote: op('deals.createNote'),
		delete: op('deals.delete'),
		detachCompanies: op('deals.detachCompanies'),
		detachContacts: op('deals.detachContacts'),
		get: op('deals.get'),
		list: op('deals.list'),
		listActivities: op('deals.listActivities'),
		listNotes: op('deals.listNotes'),
		markLost: op('deals.markLost'),
		markWon: op('deals.markWon'),
		moveStage: op('deals.moveStage'),
		reopen: op('deals.reopen'),
		update: op('deals.update'),
	},
	emailTemplates: {
		get: op('emailTemplates.get'),
		list: op('emailTemplates.list'),
	},
	emails: {
		send: op('emails.send'),
	},
	events: {
		track: op('events.track'),
	},
	forms: {
		get: op('forms.get'),
		list: op('forms.list'),
		listSubmissions: op('forms.listSubmissions'),
	},
	lists: {
		addContacts: op('lists.addContacts'),
		copy: op('lists.copy'),
		create: op('lists.create'),
		delete: op('lists.delete'),
		get: op('lists.get'),
		list: op('lists.list'),
		listContacts: op('lists.listContacts'),
		listRefreshStatus: op('lists.listRefreshStatus'),
		refresh: op('lists.refresh'),
		refreshAll: op('lists.refreshAll'),
		removeContacts: op('lists.removeContacts'),
		update: op('lists.update'),
	},
	pages: {
		create: op('pages.create'),
		delete: op('pages.delete'),
		get: op('pages.get'),
		list: op('pages.list'),
		update: op('pages.update'),
	},
	pipelines: {
		create: op('pipelines.create'),
		createStage: op('pipelines.createStage'),
		delete: op('pipelines.delete'),
		deleteStage: op('pipelines.deleteStage'),
		get: op('pipelines.get'),
		list: op('pipelines.list'),
		listStages: op('pipelines.listStages'),
		reorderStages: op('pipelines.reorderStages'),
		update: op('pipelines.update'),
		updateStage: op('pipelines.updateStage'),
	},
	purchases: {
		cancel: op('purchases.cancel'),
		create: op('purchases.create'),
		get: op('purchases.get'),
		getContactStats: op('purchases.getContactStats'),
		list: op('purchases.list'),
		listForContact: op('purchases.listForContact'),
		refund: op('purchases.refund'),
	},
	reports: {
		export: op('reports.export'),
		getBounces: op('reports.getBounces'),
		getCampaignsSummary: op('reports.getCampaignsSummary'),
		getContactsGrowth: op('reports.getContactsGrowth'),
		getEcommerceProducts: op('reports.getEcommerceProducts'),
		getEcommerceRevenue: op('reports.getEcommerceRevenue'),
		getEmailsEngagement: op('reports.getEmailsEngagement'),
		getEmailsSending: op('reports.getEmailsSending'),
		getLinksClicks: op('reports.getLinksClicks'),
		getOverview: op('reports.getOverview'),
		getUnsubscribes: op('reports.getUnsubscribes'),
	},
	sequences: {
		enroll: op('sequences.enroll'),
		get: op('sequences.get'),
		list: op('sequences.list'),
		unenroll: op('sequences.unenroll'),
	},
	tags: {
		addContacts: op('tags.addContacts'),
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		listContacts: op('tags.listContacts'),
		removeContacts: op('tags.removeContacts'),
		update: op('tags.update'),
	},
	tasks: {
		attachCompanies: op('tasks.attachCompanies'),
		attachContacts: op('tasks.attachContacts'),
		complete: op('tasks.complete'),
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		detachCompanies: op('tasks.detachCompanies'),
		detachContacts: op('tasks.detachContacts'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		reopen: op('tasks.reopen'),
		update: op('tasks.update'),
	},
} as const;

export const surecontactEndpointSchemas = {
	'automations.get': surecontactSchemaEntry('automations.get'),
	'automations.list': surecontactSchemaEntry('automations.list'),
	'campaigns.countRecipients': surecontactSchemaEntry(
		'campaigns.countRecipients',
	),
	'campaigns.create': surecontactSchemaEntry('campaigns.create'),
	'campaigns.delete': surecontactSchemaEntry('campaigns.delete'),
	'campaigns.deleteMany': surecontactSchemaEntry('campaigns.deleteMany'),
	'campaigns.duplicate': surecontactSchemaEntry('campaigns.duplicate'),
	'campaigns.estimateRecipients': surecontactSchemaEntry(
		'campaigns.estimateRecipients',
	),
	'campaigns.get': surecontactSchemaEntry('campaigns.get'),
	'campaigns.getProgress': surecontactSchemaEntry('campaigns.getProgress'),
	'campaigns.list': surecontactSchemaEntry('campaigns.list'),
	'campaigns.listContacts': surecontactSchemaEntry('campaigns.listContacts'),
	'campaigns.listRecipients': surecontactSchemaEntry(
		'campaigns.listRecipients',
	),
	'campaigns.preview': surecontactSchemaEntry('campaigns.preview'),
	'campaigns.update': surecontactSchemaEntry('campaigns.update'),
	'companies.archive': surecontactSchemaEntry('companies.archive'),
	'companies.create': surecontactSchemaEntry('companies.create'),
	'companies.createNote': surecontactSchemaEntry('companies.createNote'),
	'companies.delete': surecontactSchemaEntry('companies.delete'),
	'companies.get': surecontactSchemaEntry('companies.get'),
	'companies.linkContact': surecontactSchemaEntry('companies.linkContact'),
	'companies.linkContacts': surecontactSchemaEntry('companies.linkContacts'),
	'companies.list': surecontactSchemaEntry('companies.list'),
	'companies.listContacts': surecontactSchemaEntry('companies.listContacts'),
	'companies.listDeals': surecontactSchemaEntry('companies.listDeals'),
	'companies.listNotes': surecontactSchemaEntry('companies.listNotes'),
	'companies.listTasks': surecontactSchemaEntry('companies.listTasks'),
	'companies.setPrimaryContact': surecontactSchemaEntry(
		'companies.setPrimaryContact',
	),
	'companies.unarchive': surecontactSchemaEntry('companies.unarchive'),
	'companies.unlinkContact': surecontactSchemaEntry('companies.unlinkContact'),
	'companies.update': surecontactSchemaEntry('companies.update'),
	'companyCustomFields.get': surecontactSchemaEntry('companyCustomFields.get'),
	'companyCustomFields.list': surecontactSchemaEntry(
		'companyCustomFields.list',
	),
	'companyNotes.delete': surecontactSchemaEntry('companyNotes.delete'),
	'companyNotes.get': surecontactSchemaEntry('companyNotes.get'),
	'companyNotes.update': surecontactSchemaEntry('companyNotes.update'),
	'contactActivities.get': surecontactSchemaEntry('contactActivities.get'),
	'contactNotes.delete': surecontactSchemaEntry('contactNotes.delete'),
	'contactNotes.get': surecontactSchemaEntry('contactNotes.get'),
	'contactNotes.update': surecontactSchemaEntry('contactNotes.update'),
	'contacts.attachLists': surecontactSchemaEntry('contacts.attachLists'),
	'contacts.attachTags': surecontactSchemaEntry('contacts.attachTags'),
	'contacts.createActivity': surecontactSchemaEntry('contacts.createActivity'),
	'contacts.createNote': surecontactSchemaEntry('contacts.createNote'),
	'contacts.delete': surecontactSchemaEntry('contacts.delete'),
	'contacts.detachLists': surecontactSchemaEntry('contacts.detachLists'),
	'contacts.detachTags': surecontactSchemaEntry('contacts.detachTags'),
	'contacts.findOrCreate': surecontactSchemaEntry('contacts.findOrCreate'),
	'contacts.get': surecontactSchemaEntry('contacts.get'),
	'contacts.getByEmail': surecontactSchemaEntry('contacts.getByEmail'),
	'contacts.identify': surecontactSchemaEntry('contacts.identify'),
	'contacts.linkCompanies': surecontactSchemaEntry('contacts.linkCompanies'),
	'contacts.list': surecontactSchemaEntry('contacts.list'),
	'contacts.listActivities': surecontactSchemaEntry('contacts.listActivities'),
	'contacts.listNotes': surecontactSchemaEntry('contacts.listNotes'),
	'contacts.resendDoubleOptIn': surecontactSchemaEntry(
		'contacts.resendDoubleOptIn',
	),
	'contacts.startAutomation': surecontactSchemaEntry(
		'contacts.startAutomation',
	),
	'contacts.update': surecontactSchemaEntry('contacts.update'),
	'contacts.updateStatus': surecontactSchemaEntry('contacts.updateStatus'),
	'contacts.upsert': surecontactSchemaEntry('contacts.upsert'),
	'customFields.get': surecontactSchemaEntry('customFields.get'),
	'customFields.list': surecontactSchemaEntry('customFields.list'),
	'dealNotes.delete': surecontactSchemaEntry('dealNotes.delete'),
	'dealNotes.get': surecontactSchemaEntry('dealNotes.get'),
	'dealNotes.update': surecontactSchemaEntry('dealNotes.update'),
	'deals.attachCompanies': surecontactSchemaEntry('deals.attachCompanies'),
	'deals.attachContacts': surecontactSchemaEntry('deals.attachContacts'),
	'deals.create': surecontactSchemaEntry('deals.create'),
	'deals.createNote': surecontactSchemaEntry('deals.createNote'),
	'deals.delete': surecontactSchemaEntry('deals.delete'),
	'deals.detachCompanies': surecontactSchemaEntry('deals.detachCompanies'),
	'deals.detachContacts': surecontactSchemaEntry('deals.detachContacts'),
	'deals.get': surecontactSchemaEntry('deals.get'),
	'deals.list': surecontactSchemaEntry('deals.list'),
	'deals.listActivities': surecontactSchemaEntry('deals.listActivities'),
	'deals.listNotes': surecontactSchemaEntry('deals.listNotes'),
	'deals.markLost': surecontactSchemaEntry('deals.markLost'),
	'deals.markWon': surecontactSchemaEntry('deals.markWon'),
	'deals.moveStage': surecontactSchemaEntry('deals.moveStage'),
	'deals.reopen': surecontactSchemaEntry('deals.reopen'),
	'deals.update': surecontactSchemaEntry('deals.update'),
	'emailTemplates.get': surecontactSchemaEntry('emailTemplates.get'),
	'emailTemplates.list': surecontactSchemaEntry('emailTemplates.list'),
	'emails.send': surecontactSchemaEntry('emails.send'),
	'events.track': surecontactSchemaEntry('events.track'),
	'forms.get': surecontactSchemaEntry('forms.get'),
	'forms.list': surecontactSchemaEntry('forms.list'),
	'forms.listSubmissions': surecontactSchemaEntry('forms.listSubmissions'),
	'lists.addContacts': surecontactSchemaEntry('lists.addContacts'),
	'lists.copy': surecontactSchemaEntry('lists.copy'),
	'lists.create': surecontactSchemaEntry('lists.create'),
	'lists.delete': surecontactSchemaEntry('lists.delete'),
	'lists.get': surecontactSchemaEntry('lists.get'),
	'lists.list': surecontactSchemaEntry('lists.list'),
	'lists.listContacts': surecontactSchemaEntry('lists.listContacts'),
	'lists.listRefreshStatus': surecontactSchemaEntry('lists.listRefreshStatus'),
	'lists.refresh': surecontactSchemaEntry('lists.refresh'),
	'lists.refreshAll': surecontactSchemaEntry('lists.refreshAll'),
	'lists.removeContacts': surecontactSchemaEntry('lists.removeContacts'),
	'lists.update': surecontactSchemaEntry('lists.update'),
	'pages.create': surecontactSchemaEntry('pages.create'),
	'pages.delete': surecontactSchemaEntry('pages.delete'),
	'pages.get': surecontactSchemaEntry('pages.get'),
	'pages.list': surecontactSchemaEntry('pages.list'),
	'pages.update': surecontactSchemaEntry('pages.update'),
	'pipelines.create': surecontactSchemaEntry('pipelines.create'),
	'pipelines.createStage': surecontactSchemaEntry('pipelines.createStage'),
	'pipelines.delete': surecontactSchemaEntry('pipelines.delete'),
	'pipelines.deleteStage': surecontactSchemaEntry('pipelines.deleteStage'),
	'pipelines.get': surecontactSchemaEntry('pipelines.get'),
	'pipelines.list': surecontactSchemaEntry('pipelines.list'),
	'pipelines.listStages': surecontactSchemaEntry('pipelines.listStages'),
	'pipelines.reorderStages': surecontactSchemaEntry('pipelines.reorderStages'),
	'pipelines.update': surecontactSchemaEntry('pipelines.update'),
	'pipelines.updateStage': surecontactSchemaEntry('pipelines.updateStage'),
	'purchases.cancel': surecontactSchemaEntry('purchases.cancel'),
	'purchases.create': surecontactSchemaEntry('purchases.create'),
	'purchases.get': surecontactSchemaEntry('purchases.get'),
	'purchases.getContactStats': surecontactSchemaEntry(
		'purchases.getContactStats',
	),
	'purchases.list': surecontactSchemaEntry('purchases.list'),
	'purchases.listForContact': surecontactSchemaEntry(
		'purchases.listForContact',
	),
	'purchases.refund': surecontactSchemaEntry('purchases.refund'),
	'reports.export': surecontactSchemaEntry('reports.export'),
	'reports.getBounces': surecontactSchemaEntry('reports.getBounces'),
	'reports.getCampaignsSummary': surecontactSchemaEntry(
		'reports.getCampaignsSummary',
	),
	'reports.getContactsGrowth': surecontactSchemaEntry(
		'reports.getContactsGrowth',
	),
	'reports.getEcommerceProducts': surecontactSchemaEntry(
		'reports.getEcommerceProducts',
	),
	'reports.getEcommerceRevenue': surecontactSchemaEntry(
		'reports.getEcommerceRevenue',
	),
	'reports.getEmailsEngagement': surecontactSchemaEntry(
		'reports.getEmailsEngagement',
	),
	'reports.getEmailsSending': surecontactSchemaEntry(
		'reports.getEmailsSending',
	),
	'reports.getLinksClicks': surecontactSchemaEntry('reports.getLinksClicks'),
	'reports.getOverview': surecontactSchemaEntry('reports.getOverview'),
	'reports.getUnsubscribes': surecontactSchemaEntry('reports.getUnsubscribes'),
	'sequences.enroll': surecontactSchemaEntry('sequences.enroll'),
	'sequences.get': surecontactSchemaEntry('sequences.get'),
	'sequences.list': surecontactSchemaEntry('sequences.list'),
	'sequences.unenroll': surecontactSchemaEntry('sequences.unenroll'),
	'tags.addContacts': surecontactSchemaEntry('tags.addContacts'),
	'tags.create': surecontactSchemaEntry('tags.create'),
	'tags.delete': surecontactSchemaEntry('tags.delete'),
	'tags.get': surecontactSchemaEntry('tags.get'),
	'tags.list': surecontactSchemaEntry('tags.list'),
	'tags.listContacts': surecontactSchemaEntry('tags.listContacts'),
	'tags.removeContacts': surecontactSchemaEntry('tags.removeContacts'),
	'tags.update': surecontactSchemaEntry('tags.update'),
	'tasks.attachCompanies': surecontactSchemaEntry('tasks.attachCompanies'),
	'tasks.attachContacts': surecontactSchemaEntry('tasks.attachContacts'),
	'tasks.complete': surecontactSchemaEntry('tasks.complete'),
	'tasks.create': surecontactSchemaEntry('tasks.create'),
	'tasks.delete': surecontactSchemaEntry('tasks.delete'),
	'tasks.detachCompanies': surecontactSchemaEntry('tasks.detachCompanies'),
	'tasks.detachContacts': surecontactSchemaEntry('tasks.detachContacts'),
	'tasks.get': surecontactSchemaEntry('tasks.get'),
	'tasks.list': surecontactSchemaEntry('tasks.list'),
	'tasks.reopen': surecontactSchemaEntry('tasks.reopen'),
	'tasks.update': surecontactSchemaEntry('tasks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof surecontactEndpointsNested>;

export const surecontactEndpointMeta = {
	'automations.get': {
		riskLevel: 'read',
		description: 'Retrieve an automation workflow by its workspace UUID.',
	},
	'automations.list': {
		riskLevel: 'read',
		description: 'List the automation workflows defined in the workspace.',
	},
	'campaigns.countRecipients': {
		riskLevel: 'read',
		description:
			"Get the total number of contacts that match the campaign's recipient filters. Faster than listing recipients when you only need the count.",
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		description:
			'Create a new campaign as a draft. Only the name is required up front; all other fields (subject, content, recipients, schedule) can be filled in via subsequent updates. Created campaigns always start in `draft` status; sending happens from the UI.',
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-delete a campaign. Drafts, cancelled, and completed campaigns can be deleted. In-progress (sending) campaigns must be cancelled first. This operation removes the selected record or association.',
	},
	'campaigns.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete campaigns by explicit UUID. This permanently removes the selected campaigns.',
	},
	'campaigns.duplicate': {
		riskLevel: 'write',
		description:
			"Create a copy of an existing campaign. The new campaign is always created as a draft regardless of the original's status, so you can edit and re-send a previously-sent campaign.",
	},
	'campaigns.estimateRecipients': {
		riskLevel: 'read',
		description:
			'Get the number of contacts that would be targeted by a given set of recipient filters, without creating a campaign. Useful for sizing an audience before building out the campaign content.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Get full details of a specific campaign including content, recipients, and stats.',
	},
	'campaigns.getProgress': {
		riskLevel: 'read',
		description:
			'Get live sending progress for a campaign currently in `sending` status. Returns 400 for campaigns in any other status. Poll this endpoint to watch a send in real time.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Get all campaigns for the current workspace with optional filtering and pagination.',
	},
	'campaigns.listContacts': {
		riskLevel: 'read',
		description:
			'Get the contacts a campaign was sent to, including per-contact engagement data (sent, delivered, opened, clicked, bounced, etc.). Paginated.',
	},
	'campaigns.listRecipients': {
		riskLevel: 'read',
		description:
			"Get a sample of contacts that match the campaign's recipient filters. Useful for confirming the audience before sending. Returns up to 100 recipients per call.",
	},
	'campaigns.preview': {
		riskLevel: 'read',
		description:
			"Render the campaign's HTML and text content with merge tags resolved against a real contact in the workspace. Pass a `contact_uuid` to preview as a specific contact, or omit it to use the first matching recipient.",
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		description:
			'Update fields on an existing draft campaign. All body fields are optional — only the fields you supply will be changed. Drafts can be progressively built up across multiple update calls.',
	},
	'companies.archive': {
		riskLevel: 'write',
		description:
			'Archive a company to hide it from the active list. Use companies.unarchive to restore it.',
	},
	'companies.create': {
		riskLevel: 'write',
		description:
			'Counts against the `companies` plan limit. Triggers the `FirstCompanyCreated` organization milestone on the first successful create per workspace. Company names are unique per workspace (case-insensitive, whitespace-trimmed). Soft-deleted companies free their name for reuse. Pass `contact_uuids` to link existing contacts in the same request. The `data` field always contains the company resource. When `contact_uuids` is provided, a top-level `contacts` key is also returned with `attached`, `skipped`, and `errors`. Per-contact attach failures do not roll back the created company.',
	},
	'companies.createNote': {
		riskLevel: 'write',
		description: 'Create note for the selected company in the workspace.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes the company; pivot links to contacts are preserved and the contact's `company` string column is not affected. This operation removes the selected record or association.",
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Returns a single company by UUID with createdBy, parentCompany, and customValues eager-loaded.',
	},
	'companies.linkContact': {
		riskLevel: 'write',
		description:
			"If `is_primary` is omitted, the link is auto-marked primary when this is the contact's first company link.",
	},
	'companies.linkContacts': {
		riskLevel: 'write',
		description:
			"`is_primary` is only honored when exactly one contact_uuid is provided — for multi-attach it is ignored and the existing auto-promote rule applies (a contact's first company link becomes primary by default). Per-contact failures are collected and reported in the response, so a single bad UUID does not block the rest of the batch.",
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated, filterable, sortable list of companies in the current workspace. Requires the workspace plan to have the `companies` feature.',
	},
	'companies.listContacts': {
		riskLevel: 'read',
		description:
			"Returns a paginated list of contacts the company is linked to, ordered with the primary contact first then by linked_at desc. Each entry includes the pivot data (is_primary, role, linked_via, linked_at) needed to render the company's Linked Contacts tab. Requires the workspace plan to have the `companies` feature.",
	},
	'companies.listDeals': {
		riskLevel: 'read',
		description: 'List deals linked to the specified company.',
	},
	'companies.listNotes': {
		riskLevel: 'read',
		description:
			'Get paginated notes for a specific company in reverse chronological order.',
	},
	'companies.listTasks': {
		riskLevel: 'read',
		description: 'List tasks linked to the specified company.',
	},
	'companies.setPrimaryContact': {
		riskLevel: 'write',
		description:
			"Marks this company as the contact's primary link and clears the flag from any other company links the contact has.",
	},
	'companies.unarchive': {
		riskLevel: 'write',
		description: 'Restore an archived company to the active list.',
	},
	'companies.unlinkContact': {
		riskLevel: 'destructive',
		description:
			"If the contact's primary link is removed, one of the remaining links is promoted to primary automatically.",
	},
	'companies.update': {
		riskLevel: 'write',
		description:
			'Setting `logo_url` to a non-empty value flips `logo_source` to `manual` and locks the favicon fetcher from overwriting it. To return to auto-managed, hit POST /companies/{uuid}/logo/reset — sending `logo_url: null` via this endpoint leaves `logo_source` unchanged. Renaming to a name already taken by another non-soft-deleted company in the same workspace returns 422. Compare names case-insensitively after trimming whitespace.',
	},
	'companyCustomFields.get': {
		riskLevel: 'read',
		description:
			'Retrieve the workspace company custom fields record identified by its UUID.',
	},
	'companyCustomFields.list': {
		riskLevel: 'read',
		description:
			'Returns the company-scoped custom field schema for the current workspace. Pass `?grouped=true` to receive fields nested under their sections (`sections` + `uncategorized`); the default flat response is unchanged.',
	},
	'companyNotes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected company note from the workspace. This operation removes the selected record or association.',
	},
	'companyNotes.get': {
		riskLevel: 'read',
		description:
			'Retrieve the workspace company notes record identified by its UUID.',
	},
	'companyNotes.update': {
		riskLevel: 'write',
		description:
			'The note creator can always update their own note; everyone else requires manager+ role on the workspace.',
	},
	'contactActivities.get': {
		riskLevel: 'read',
		description: 'Get details of a specific activity.',
	},
	'contactNotes.delete': {
		riskLevel: 'destructive',
		description:
			'Soft delete a note. Only the note creator or workspace managers can delete notes. This operation removes the selected record or association.',
	},
	'contactNotes.get': {
		riskLevel: 'read',
		description: 'Get details of a specific note.',
	},
	'contactNotes.update': {
		riskLevel: 'write',
		description:
			'Update an existing note. Only the note creator or workspace managers can update notes.',
	},
	'contacts.attachLists': {
		riskLevel: 'destructive',
		description: 'Attach lists for the selected contact in the workspace.',
	},
	'contacts.attachTags': {
		riskLevel: 'destructive',
		description: 'Attach tags for the selected contact in the workspace.',
	},
	'contacts.createActivity': {
		riskLevel: 'write',
		description:
			'Create a new activity for a contact. This is useful for logging external events or custom integrations. The activity will be attributed to the authenticated user (or API key owner).',
	},
	'contacts.createNote': {
		riskLevel: 'write',
		description:
			'Create a new note for a contact. The note will be attributed to the authenticated user (or API key owner for public API).',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected contact from the workspace. This operation removes the selected record or association.',
	},
	'contacts.detachLists': {
		riskLevel: 'write',
		description: 'Detach lists for the selected contact in the workspace.',
	},
	'contacts.detachTags': {
		riskLevel: 'write',
		description: 'Detach tags for the selected contact in the workspace.',
	},
	'contacts.findOrCreate': {
		riskLevel: 'destructive',
		description:
			"Find an existing contact by email or create a new one if not found. This is an idempotent operation - calling multiple times with the same email will return the same contact without modifications. Behavior: - If contact with email exists → Return existing contact (no updates to primary fields) - If contact doesn't exist → Create new contact with provided data - If `tag_uuids` or `list_uuids` are provided → Tags/lists are appended to the contact (both new and existing) Use this endpoint when you want to ensure a contact exists without overwriting any existing data.",
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Retrieve the workspace contacts record identified by its UUID.',
	},
	'contacts.getByEmail': {
		riskLevel: 'read',
		description:
			'Look up a contact by their email address. Returns the contact if found, or a 404 response if no contact exists with the given email.',
	},
	'contacts.identify': {
		riskLevel: 'destructive',
		description:
			'Creates the contact if it does not exist, or updates its name and phone.',
	},
	'contacts.linkCompanies': {
		riskLevel: 'write',
		description:
			"Symmetric counterpart of POST /companies/{uuid}/contacts/bulk-attach. `is_primary` is only honored when exactly one company_uuid is provided — for multi-attach it is ignored and the existing auto-promote rule applies (a contact's first company link becomes primary by default). Per-company failures are collected and reported in the response, so a single bad UUID does not block the rest of the batch.",
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts with optional search and sorting. Follow the page number for additional results.',
	},
	'contacts.listActivities': {
		riskLevel: 'read',
		description:
			'Get paginated activities for a specific contact. Activities are returned in reverse chronological order (newest first).',
	},
	'contacts.listNotes': {
		riskLevel: 'read',
		description:
			'Get paginated notes for a specific contact. Notes are returned in reverse chronological order (newest first).',
	},
	'contacts.resendDoubleOptIn': {
		riskLevel: 'destructive',
		description:
			"Regenerates the opt-in token and re-sends the confirmation email using the workspace's configured opt-in template. Only applies to contacts in the `pending` status.",
	},
	'contacts.startAutomation': {
		riskLevel: 'destructive',
		description:
			"Manually triggers an active automation for a contact. The automation runs asynchronously through the standard execution pipeline. Both the contact and the automation must belong to the caller's workspace, and the automation must be in `active` status. Sibling of ContactController::startAutomation, which takes the automation_uuid from the request body. This variant takes both entities from the URL — used by the public API.",
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description:
			"Update an existing contact's information. Only the fields provided will be updated.",
	},
	'contacts.updateStatus': {
		riskLevel: 'destructive',
		description:
			'Change the contact’s email delivery status. Selecting active can reverse an opt-out.',
	},
	'contacts.upsert': {
		riskLevel: 'destructive',
		description:
			"Create a new contact or update an existing one based on email address. This is an idempotent operation ideal for syncing contact data from external systems. Behavior: - If contact with email exists → Update with provided data, return with `is_created: false` - If contact doesn't exist → Create new contact, return with `is_created: true` - If `tag_uuids` or `list_uuids` are provided → Tags/lists are appended to the contact (both new and existing) - If `remove_tag_uuids` or `remove_list_uuids` are provided → Those tags/lists are removed from an existing contact (ignored for newly created contacts, and for tags/lists the contact does not have) Use this endpoint when you want to keep contact data synchronized with an external system.",
	},
	'customFields.get': {
		riskLevel: 'read',
		description:
			'Retrieve the workspace custom fields record identified by its UUID.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Pass `?grouped=true` to receive fields nested under their sections. The default flat response remains backward-compatible.',
	},
	'dealNotes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected deal note from the workspace. This operation removes the selected record or association.',
	},
	'dealNotes.get': {
		riskLevel: 'read',
		description:
			'Retrieve the workspace deal notes record identified by its UUID.',
	},
	'dealNotes.update': {
		riskLevel: 'write',
		description: 'Change the supplied fields on the selected deal note.',
	},
	'deals.attachCompanies': {
		riskLevel: 'write',
		description: 'Attach companies for the selected deal in the workspace.',
	},
	'deals.attachContacts': {
		riskLevel: 'write',
		description: 'Attach contacts for the selected deal in the workspace.',
	},
	'deals.create': {
		riskLevel: 'write',
		description: 'Create a deal in the workspace using the supplied fields.',
	},
	'deals.createNote': {
		riskLevel: 'write',
		description: 'Create note for the selected deal in the workspace.',
	},
	'deals.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected deal from the workspace. This operation removes the selected record or association.',
	},
	'deals.detachCompanies': {
		riskLevel: 'write',
		description: 'Detach companies for the selected deal in the workspace.',
	},
	'deals.detachContacts': {
		riskLevel: 'write',
		description: 'Detach contacts for the selected deal in the workspace.',
	},
	'deals.get': {
		riskLevel: 'read',
		description: 'Retrieve the workspace deals record identified by its UUID.',
	},
	'deals.list': {
		riskLevel: 'read',
		description: 'List the workspace’s deals using the supplied filters.',
	},
	'deals.listActivities': {
		riskLevel: 'read',
		description: 'List activities for the selected deal in the workspace.',
	},
	'deals.listNotes': {
		riskLevel: 'read',
		description: 'List notes for the selected deal in the workspace.',
	},
	'deals.markLost': {
		riskLevel: 'write',
		description:
			'Mark the specified deal as lost with a reason and optional notes.',
	},
	'deals.markWon': {
		riskLevel: 'destructive',
		description: 'Mark the specified deal as won.',
	},
	'deals.moveStage': {
		riskLevel: 'destructive',
		description: 'Move an existing deal to the specified pipeline stage.',
	},
	'deals.reopen': {
		riskLevel: 'write',
		description: 'Reopen a closed deal in the specified stage.',
	},
	'deals.update': {
		riskLevel: 'write',
		description: 'Change the supplied fields on the selected deal.',
	},
	'emailTemplates.get': {
		riskLevel: 'read',
		description:
			'Retrieve the workspace email templates record identified by its UUID.',
	},
	'emailTemplates.list': {
		riskLevel: 'read',
		description:
			'List the workspace’s email templates using the supplied filters.',
	},
	'emails.send': {
		riskLevel: 'destructive',
		description:
			'Send a one-off email to a contact. The email is queued and delivered asynchronously. Provide either a raw `subject` + HTML `body`, or a `template_uuid` (with optional `variables` substituted into the template). Caller-provided variables are applied first; standard `@{{contact.*}}` and `@{{workspace.*}}` placeholders are resolved at send time.',
	},
	'events.track': {
		riskLevel: 'destructive',
		description:
			'Send one event (`email`, `event`, optional `properties`, `url`, `referrer`, `occurred_at`, `idempotency_key`) or a batch of up to 100 as `events: [...]`. Events are processed asynchronously. Re-sending an event with the same `idempotency_key` is safe.',
	},
	'forms.get': {
		riskLevel: 'read',
		description: 'Retrieve the workspace forms record identified by its UUID.',
	},
	'forms.list': {
		riskLevel: 'read',
		description: 'List the workspace’s forms using the supplied filters.',
	},
	'forms.listSubmissions': {
		riskLevel: 'read',
		description: 'List submissions for the selected form in the workspace.',
	},
	'lists.addContacts': {
		riskLevel: 'destructive',
		description: 'Add contacts for the selected list in the workspace.',
	},
	'lists.copy': {
		riskLevel: 'write',
		description: 'Copy for the selected list in the workspace.',
	},
	'lists.create': {
		riskLevel: 'destructive',
		description: 'Create a list in the workspace using the supplied fields.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected list from the workspace. This operation removes the selected record or association.',
	},
	'lists.get': {
		riskLevel: 'read',
		description: 'Retrieve the workspace lists record identified by its UUID.',
	},
	'lists.list': {
		riskLevel: 'read',
		description: 'List the workspace’s lists using the supplied filters.',
	},
	'lists.listContacts': {
		riskLevel: 'read',
		description:
			'List contacts in a list. SureContact evaluates dynamic list filters at request time.',
	},
	'lists.listRefreshStatus': {
		riskLevel: 'read',
		description: 'List refresh status for the selected list in the workspace.',
	},
	'lists.refresh': {
		riskLevel: 'destructive',
		description: 'Refresh for the selected list in the workspace.',
	},
	'lists.refreshAll': {
		riskLevel: 'destructive',
		description: 'Refresh all for the selected list in the workspace.',
	},
	'lists.removeContacts': {
		riskLevel: 'write',
		description: 'Remove contacts for the selected list in the workspace.',
	},
	'lists.update': {
		riskLevel: 'destructive',
		description: 'Change the supplied fields on the selected list.',
	},
	'pages.create': {
		riskLevel: 'destructive',
		description:
			'Create a new landing page as a draft. Optionally initialise it from an existing template. > Tip — building `design_json` programmatically? > Use the SureContact Claude Skills (https://surecontact.com/skills/) to generate a complete, > valid `design_json` payload from a plain-text description. The skill produces ready-to-use > JSON that you can pass directly to this endpoint without touching the visual builder.',
	},
	'pages.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-delete a landing page. The page is removed from the workspace and its public URL is unpublished. This operation removes the selected record or association.',
	},
	'pages.get': {
		riskLevel: 'read',
		description:
			'Retrieve a single landing page including its full design JSON.',
	},
	'pages.list': {
		riskLevel: 'read',
		description:
			'Get all landing pages for the current workspace with optional filtering and sorting.',
	},
	'pages.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing landing page. All fields are optional — only supplied fields are updated. > Tip — building `design_json` programmatically? > Use the SureContact Claude Skills (https://surecontact.com/skills/) to generate a complete, > valid `design_json` payload from a plain-text description. The skill produces ready-to-use > JSON that you can pass directly to this endpoint without touching the visual builder.',
	},
	'pipelines.create': {
		riskLevel: 'write',
		description:
			'Create a pipeline in the workspace using the supplied fields.',
	},
	'pipelines.createStage': {
		riskLevel: 'write',
		description: 'Create a stage in the specified pipeline.',
	},
	'pipelines.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected pipeline from the workspace. This operation removes the selected record or association.',
	},
	'pipelines.deleteStage': {
		riskLevel: 'destructive',
		description:
			'Delete the selected stage from its pipeline. This operation removes the selected record or association.',
	},
	'pipelines.get': {
		riskLevel: 'read',
		description:
			'Retrieve the workspace pipelines record identified by its UUID.',
	},
	'pipelines.list': {
		riskLevel: 'read',
		description: 'List the workspace’s pipelines using the supplied filters.',
	},
	'pipelines.listStages': {
		riskLevel: 'read',
		description: 'Requires ?pipeline_uuid= query param.',
	},
	'pipelines.reorderStages': {
		riskLevel: 'write',
		description:
			'Change stage order using a list of stage UUIDs and positions.',
	},
	'pipelines.update': {
		riskLevel: 'write',
		description: 'Change the supplied fields on the selected pipeline.',
	},
	'pipelines.updateStage': {
		riskLevel: 'write',
		description: 'Change the supplied fields on a pipeline stage.',
	},
	'purchases.cancel': {
		riskLevel: 'destructive',
		description:
			"Mark a purchase as cancelled. This updates the status to 'cancelled' and records the cancellation timestamp.",
	},
	'purchases.create': {
		riskLevel: 'destructive',
		description:
			"Track a new purchase for a contact. The contact can be identified by UUID or email. If using email and the contact doesn't exist, a new contact will be created automatically.",
	},
	'purchases.get': {
		riskLevel: 'read',
		description: 'Retrieve a specific purchase by UUID.',
	},
	'purchases.getContactStats': {
		riskLevel: 'read',
		description:
			'Retrieve purchase statistics for a specific contact including total purchases, total spent, average order value, and purchase date range.',
	},
	'purchases.list': {
		riskLevel: 'read',
		description:
			'Get paginated list of purchases for the workspace. Purchases are returned in reverse chronological order (newest first).',
	},
	'purchases.listForContact': {
		riskLevel: 'read',
		description:
			'Retrieve purchase history for a specific contact, ordered by most recent first.',
	},
	'purchases.refund': {
		riskLevel: 'destructive',
		description:
			"Mark a purchase as refunded. This updates the status to 'refunded' and records the refund timestamp.",
	},
	'reports.export': {
		riskLevel: 'read',
		description: 'Downloads report data as CSV or Excel file.',
	},
	'reports.getBounces': {
		riskLevel: 'read',
		description: 'Returns bounce statistics with hard/soft bounce breakdown.',
	},
	'reports.getCampaignsSummary': {
		riskLevel: 'read',
		description: 'Returns aggregated metrics across all campaigns.',
	},
	'reports.getContactsGrowth': {
		riskLevel: 'read',
		description:
			'Returns contact growth statistics with optional filtering by tag or list.',
	},
	'reports.getEcommerceProducts': {
		riskLevel: 'read',
		description: 'Returns top products by revenue and order count.',
	},
	'reports.getEcommerceRevenue': {
		riskLevel: 'read',
		description:
			'Returns revenue statistics including total revenue, orders, AOV, and trends.',
	},
	'reports.getEmailsEngagement': {
		riskLevel: 'read',
		description:
			'Returns email engagement statistics including opens, clicks, and rates.',
	},
	'reports.getEmailsSending': {
		riskLevel: 'read',
		description:
			'Returns email sending statistics including sent, delivered, failed, and bounced counts.',
	},
	'reports.getLinksClicks': {
		riskLevel: 'read',
		description:
			'Returns top clicked links with total and unique click counts.',
	},
	'reports.getOverview': {
		riskLevel: 'read',
		description:
			'Returns high-level KPIs across contacts, emails, engagement, and revenue with optional comparison to previous period.',
	},
	'reports.getUnsubscribes': {
		riskLevel: 'read',
		description:
			'Returns unsubscribe statistics with optional reasons breakdown.',
	},
	'sequences.enroll': {
		riskLevel: 'destructive',
		description:
			"Enrolls a contact in an active sequence. The contact must belong to the caller's workspace and the sequence must be in `active` status. The first sequence email is sent shortly after enrollment.",
	},
	'sequences.get': {
		riskLevel: 'read',
		description:
			'Returns a single sequence by UUID. Returns 404 if the automation exists but is not a sequence (i.e., a workflow).',
	},
	'sequences.list': {
		riskLevel: 'read',
		description:
			'Public-API alias of `index()` filtered to type=sequence. Returns a paginated list of sequences (Automations of type=sequence) in the current workspace.',
	},
	'sequences.unenroll': {
		riskLevel: 'destructive',
		description:
			'Cancels any active executions for the contact in the sequence and marks the subscriber as cancelled. Idempotent — calling on a non-enrolled contact returns success with `cancelled_executions: 0`.',
	},
	'tags.addContacts': {
		riskLevel: 'destructive',
		description:
			'Add multiple contacts to a tag. Contacts that already have the tag will be skipped. Maximum 10,000 contacts per request.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create a new tag in the current workspace.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a tag. This will remove the tag from all contacts. This operation removes the selected record or association.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Get details of a specific tag.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Get all tags for the current workspace with optional search and sorting.',
	},
	'tags.listContacts': {
		riskLevel: 'read',
		description: 'Get all contacts that have this tag applied.',
	},
	'tags.removeContacts': {
		riskLevel: 'write',
		description:
			"Remove multiple contacts from a tag. Contacts that don't have the tag will be skipped. Maximum 10,000 contacts per request.",
	},
	'tags.update': {
		riskLevel: 'write',
		description: "Update an existing tag's details.",
	},
	'tasks.attachCompanies': {
		riskLevel: 'write',
		description: 'Attach companies for the selected task in the workspace.',
	},
	'tasks.attachContacts': {
		riskLevel: 'write',
		description: 'Attach contacts for the selected task in the workspace.',
	},
	'tasks.complete': {
		riskLevel: 'write',
		description: 'Mark the selected task as done.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description: 'Create a task in the workspace using the supplied fields.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected task from the workspace. This operation removes the selected record or association.',
	},
	'tasks.detachCompanies': {
		riskLevel: 'write',
		description: 'Detach companies for the selected task in the workspace.',
	},
	'tasks.detachContacts': {
		riskLevel: 'write',
		description: 'Detach contacts for the selected task in the workspace.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Retrieve the workspace tasks record identified by its UUID.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List the workspace’s tasks using the supplied filters.',
	},
	'tasks.reopen': {
		riskLevel: 'write',
		description:
			'Mark the selected task as incomplete so it can be worked on again.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description: 'Change the supplied fields on the selected task.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof surecontactEndpointsNested
>;
