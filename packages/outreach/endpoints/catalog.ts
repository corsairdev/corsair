// Generated with endpoints/operation-types.ts from Outreach's OpenAPI spec:
// one entry per operation in outreach-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { outreachSchemaEntry } from './openapi-schema';
import { createOutreachOperation as op } from './operations';

export const outreachEndpointsNested = {
	accountNotes: {
		create: op('accountNotes.create'),
		delete: op('accountNotes.delete'),
		get: op('accountNotes.get'),
		list: op('accountNotes.list'),
		update: op('accountNotes.update'),
	},
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		update: op('accounts.update'),
	},
	auditLogs: {
		list: op('auditLogs.list'),
	},
	batchItems: {
		get: op('batchItems.get'),
		list: op('batchItems.list'),
	},
	batches: {
		addAccountAssignments: op('batches.addAccountAssignments'),
		addAccountTags: op('batches.addAccountTags'),
		addProspectAssignments: op('batches.addProspectAssignments'),
		addProspectTags: op('batches.addProspectTags'),
		addProspectsToSequence: op('batches.addProspectsToSequence'),
		assignAccountOwner: op('batches.assignAccountOwner'),
		assignProspectAccount: op('batches.assignProspectAccount'),
		assignProspectOpportunity: op('batches.assignProspectOpportunity'),
		assignProspectOwner: op('batches.assignProspectOwner'),
		cancel: op('batches.cancel'),
		confirm: op('batches.confirm'),
		deleteAccounts: op('batches.deleteAccounts'),
		deleteCustomObjects: op('batches.deleteCustomObjects'),
		deleteProspects: op('batches.deleteProspects'),
		finishProspectSequences: op('batches.finishProspectSequences'),
		get: op('batches.get'),
		list: op('batches.list'),
		modifyAccounts: op('batches.modifyAccounts'),
		modifyCustomObjects: op('batches.modifyCustomObjects'),
		modifyProspects: op('batches.modifyProspects'),
		pauseProspectSequences: op('batches.pauseProspectSequences'),
		removeAccountAssignments: op('batches.removeAccountAssignments'),
		removeAccountTags: op('batches.removeAccountTags'),
		removeAllAccountAssignments: op('batches.removeAllAccountAssignments'),
		removeAllProspectAssignments: op('batches.removeAllProspectAssignments'),
		removeProspectAssignments: op('batches.removeProspectAssignments'),
		removeProspectTags: op('batches.removeProspectTags'),
	},
	callDispositions: {
		create: op('callDispositions.create'),
		delete: op('callDispositions.delete'),
		get: op('callDispositions.get'),
		list: op('callDispositions.list'),
		update: op('callDispositions.update'),
	},
	callPurposes: {
		create: op('callPurposes.create'),
		delete: op('callPurposes.delete'),
		get: op('callPurposes.get'),
		list: op('callPurposes.list'),
		update: op('callPurposes.update'),
	},
	calls: {
		create: op('calls.create'),
		delete: op('calls.delete'),
		get: op('calls.get'),
		list: op('calls.list'),
	},
	complianceRequests: {
		create: op('complianceRequests.create'),
		get: op('complianceRequests.get'),
		list: op('complianceRequests.list'),
	},
	contentCategories: {
		create: op('contentCategories.create'),
		delete: op('contentCategories.delete'),
		get: op('contentCategories.get'),
		list: op('contentCategories.list'),
		update: op('contentCategories.update'),
	},
	contentCategoryMemberships: {
		create: op('contentCategoryMemberships.create'),
		delete: op('contentCategoryMemberships.delete'),
		get: op('contentCategoryMemberships.get'),
		list: op('contentCategoryMemberships.list'),
	},
	contentCategoryOwnerships: {
		create: op('contentCategoryOwnerships.create'),
		delete: op('contentCategoryOwnerships.delete'),
		list: op('contentCategoryOwnerships.list'),
	},
	duties: {
		list: op('duties.list'),
	},
	emailAddresses: {
		create: op('emailAddresses.create'),
		delete: op('emailAddresses.delete'),
		get: op('emailAddresses.get'),
		list: op('emailAddresses.list'),
		update: op('emailAddresses.update'),
	},
	events: {
		get: op('events.get'),
		list: op('events.list'),
	},
	favorites: {
		create: op('favorites.create'),
		delete: op('favorites.delete'),
		get: op('favorites.get'),
		list: op('favorites.list'),
	},
	imports: {
		bulkUpsert: op('imports.bulkUpsert'),
		generateUploadLink: op('imports.generateUploadLink'),
		get: op('imports.get'),
		importAccounts: op('imports.importAccounts'),
		importProspects: op('imports.importProspects'),
		upsertCustomObjects: op('imports.upsertCustomObjects'),
		validateUpload: op('imports.validateUpload'),
	},
	kaiaRecordings: {
		get: op('kaiaRecordings.get'),
		list: op('kaiaRecordings.list'),
	},
	kaiaVoiceImports: {
		create: op('kaiaVoiceImports.create'),
	},
	mailAliases: {
		get: op('mailAliases.get'),
		list: op('mailAliases.list'),
	},
	mailboxes: {
		create: op('mailboxes.create'),
		delete: op('mailboxes.delete'),
		get: op('mailboxes.get'),
		linkEwsMasterAccount: op('mailboxes.linkEwsMasterAccount'),
		list: op('mailboxes.list'),
		testSend: op('mailboxes.testSend'),
		testSync: op('mailboxes.testSync'),
		unlinkEwsMasterAccount: op('mailboxes.unlinkEwsMasterAccount'),
		update: op('mailboxes.update'),
	},
	mailings: {
		create: op('mailings.create'),
		get: op('mailings.get'),
		list: op('mailings.list'),
	},
	opportunities: {
		create: op('opportunities.create'),
		delete: op('opportunities.delete'),
		get: op('opportunities.get'),
		list: op('opportunities.list'),
		update: op('opportunities.update'),
	},
	opportunityProspectRoles: {
		create: op('opportunityProspectRoles.create'),
		delete: op('opportunityProspectRoles.delete'),
		get: op('opportunityProspectRoles.get'),
		list: op('opportunityProspectRoles.list'),
		update: op('opportunityProspectRoles.update'),
	},
	opportunityStages: {
		create: op('opportunityStages.create'),
		delete: op('opportunityStages.delete'),
		get: op('opportunityStages.get'),
		list: op('opportunityStages.list'),
		update: op('opportunityStages.update'),
	},
	orgSettings: {
		get: op('orgSettings.get'),
		update: op('orgSettings.update'),
	},
	personas: {
		create: op('personas.create'),
		delete: op('personas.delete'),
		get: op('personas.get'),
		list: op('personas.list'),
		update: op('personas.update'),
	},
	phoneNumbers: {
		create: op('phoneNumbers.create'),
		delete: op('phoneNumbers.delete'),
		get: op('phoneNumbers.get'),
		list: op('phoneNumbers.list'),
		update: op('phoneNumbers.update'),
	},
	products: {
		create: op('products.create'),
		delete: op('products.delete'),
		get: op('products.get'),
		list: op('products.list'),
		update: op('products.update'),
	},
	profiles: {
		create: op('profiles.create'),
		delete: op('profiles.delete'),
		get: op('profiles.get'),
		list: op('profiles.list'),
		update: op('profiles.update'),
	},
	prospectNotes: {
		create: op('prospectNotes.create'),
		delete: op('prospectNotes.delete'),
		get: op('prospectNotes.get'),
		list: op('prospectNotes.list'),
		update: op('prospectNotes.update'),
	},
	prospects: {
		create: op('prospects.create'),
		delete: op('prospects.delete'),
		get: op('prospects.get'),
		list: op('prospects.list'),
		update: op('prospects.update'),
	},
	purchases: {
		create: op('purchases.create'),
		delete: op('purchases.delete'),
		get: op('purchases.get'),
		list: op('purchases.list'),
		update: op('purchases.update'),
	},
	recipients: {
		create: op('recipients.create'),
		delete: op('recipients.delete'),
		get: op('recipients.get'),
		list: op('recipients.list'),
		update: op('recipients.update'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		list: op('roles.list'),
		update: op('roles.update'),
	},
	rulesets: {
		create: op('rulesets.create'),
		delete: op('rulesets.delete'),
		get: op('rulesets.get'),
		list: op('rulesets.list'),
		update: op('rulesets.update'),
	},
	sequenceStates: {
		create: op('sequenceStates.create'),
		delete: op('sequenceStates.delete'),
		finish: op('sequenceStates.finish'),
		get: op('sequenceStates.get'),
		list: op('sequenceStates.list'),
		pause: op('sequenceStates.pause'),
		resume: op('sequenceStates.resume'),
	},
	sequenceSteps: {
		create: op('sequenceSteps.create'),
		get: op('sequenceSteps.get'),
		list: op('sequenceSteps.list'),
		update: op('sequenceSteps.update'),
	},
	sequenceTemplates: {
		activate: op('sequenceTemplates.activate'),
		create: op('sequenceTemplates.create'),
		deactivate: op('sequenceTemplates.deactivate'),
		delete: op('sequenceTemplates.delete'),
		get: op('sequenceTemplates.get'),
		list: op('sequenceTemplates.list'),
		update: op('sequenceTemplates.update'),
	},
	sequences: {
		activate: op('sequences.activate'),
		create: op('sequences.create'),
		deactivate: op('sequences.deactivate'),
		delete: op('sequences.delete'),
		get: op('sequences.get'),
		list: op('sequences.list'),
		lock: op('sequences.lock'),
		unlock: op('sequences.unlock'),
		update: op('sequences.update'),
	},
	snippets: {
		create: op('snippets.create'),
		delete: op('snippets.delete'),
		get: op('snippets.get'),
		list: op('snippets.list'),
		update: op('snippets.update'),
	},
	stages: {
		create: op('stages.create'),
		delete: op('stages.delete'),
		get: op('stages.get'),
		list: op('stages.list'),
		update: op('stages.update'),
	},
	taskDispositions: {
		create: op('taskDispositions.create'),
		delete: op('taskDispositions.delete'),
		get: op('taskDispositions.get'),
		list: op('taskDispositions.list'),
		update: op('taskDispositions.update'),
	},
	taskPriorities: {
		get: op('taskPriorities.get'),
		list: op('taskPriorities.list'),
	},
	taskPurposes: {
		create: op('taskPurposes.create'),
		delete: op('taskPurposes.delete'),
		get: op('taskPurposes.get'),
		list: op('taskPurposes.list'),
		update: op('taskPurposes.update'),
	},
	tasks: {
		advance: op('tasks.advance'),
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		deliver: op('tasks.deliver'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		logMeetInPerson: op('tasks.logMeetInPerson'),
		markComplete: op('tasks.markComplete'),
		reassignOwner: op('tasks.reassignOwner'),
		reschedule: op('tasks.reschedule'),
		snooze: op('tasks.snooze'),
		update: op('tasks.update'),
		updateNote: op('tasks.updateNote'),
		updateOpportunityAssociation: op('tasks.updateOpportunityAssociation'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		update: op('teams.update'),
	},
	templates: {
		create: op('templates.create'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		update: op('templates.update'),
	},
	users: {
		create: op('users.create'),
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
} as const;

export const outreachEndpointSchemas = {
	'accountNotes.create': outreachSchemaEntry('accountNotes.create'),
	'accountNotes.delete': outreachSchemaEntry('accountNotes.delete'),
	'accountNotes.get': outreachSchemaEntry('accountNotes.get'),
	'accountNotes.list': outreachSchemaEntry('accountNotes.list'),
	'accountNotes.update': outreachSchemaEntry('accountNotes.update'),
	'accounts.create': outreachSchemaEntry('accounts.create'),
	'accounts.delete': outreachSchemaEntry('accounts.delete'),
	'accounts.get': outreachSchemaEntry('accounts.get'),
	'accounts.list': outreachSchemaEntry('accounts.list'),
	'accounts.update': outreachSchemaEntry('accounts.update'),
	'auditLogs.list': outreachSchemaEntry('auditLogs.list'),
	'batchItems.get': outreachSchemaEntry('batchItems.get'),
	'batchItems.list': outreachSchemaEntry('batchItems.list'),
	'batches.addAccountAssignments': outreachSchemaEntry(
		'batches.addAccountAssignments',
	),
	'batches.addAccountTags': outreachSchemaEntry('batches.addAccountTags'),
	'batches.addProspectAssignments': outreachSchemaEntry(
		'batches.addProspectAssignments',
	),
	'batches.addProspectTags': outreachSchemaEntry('batches.addProspectTags'),
	'batches.addProspectsToSequence': outreachSchemaEntry(
		'batches.addProspectsToSequence',
	),
	'batches.assignAccountOwner': outreachSchemaEntry(
		'batches.assignAccountOwner',
	),
	'batches.assignProspectAccount': outreachSchemaEntry(
		'batches.assignProspectAccount',
	),
	'batches.assignProspectOpportunity': outreachSchemaEntry(
		'batches.assignProspectOpportunity',
	),
	'batches.assignProspectOwner': outreachSchemaEntry(
		'batches.assignProspectOwner',
	),
	'batches.cancel': outreachSchemaEntry('batches.cancel'),
	'batches.confirm': outreachSchemaEntry('batches.confirm'),
	'batches.deleteAccounts': outreachSchemaEntry('batches.deleteAccounts'),
	'batches.deleteCustomObjects': outreachSchemaEntry(
		'batches.deleteCustomObjects',
	),
	'batches.deleteProspects': outreachSchemaEntry('batches.deleteProspects'),
	'batches.finishProspectSequences': outreachSchemaEntry(
		'batches.finishProspectSequences',
	),
	'batches.get': outreachSchemaEntry('batches.get'),
	'batches.list': outreachSchemaEntry('batches.list'),
	'batches.modifyAccounts': outreachSchemaEntry('batches.modifyAccounts'),
	'batches.modifyCustomObjects': outreachSchemaEntry(
		'batches.modifyCustomObjects',
	),
	'batches.modifyProspects': outreachSchemaEntry('batches.modifyProspects'),
	'batches.pauseProspectSequences': outreachSchemaEntry(
		'batches.pauseProspectSequences',
	),
	'batches.removeAccountAssignments': outreachSchemaEntry(
		'batches.removeAccountAssignments',
	),
	'batches.removeAccountTags': outreachSchemaEntry('batches.removeAccountTags'),
	'batches.removeAllAccountAssignments': outreachSchemaEntry(
		'batches.removeAllAccountAssignments',
	),
	'batches.removeAllProspectAssignments': outreachSchemaEntry(
		'batches.removeAllProspectAssignments',
	),
	'batches.removeProspectAssignments': outreachSchemaEntry(
		'batches.removeProspectAssignments',
	),
	'batches.removeProspectTags': outreachSchemaEntry(
		'batches.removeProspectTags',
	),
	'callDispositions.create': outreachSchemaEntry('callDispositions.create'),
	'callDispositions.delete': outreachSchemaEntry('callDispositions.delete'),
	'callDispositions.get': outreachSchemaEntry('callDispositions.get'),
	'callDispositions.list': outreachSchemaEntry('callDispositions.list'),
	'callDispositions.update': outreachSchemaEntry('callDispositions.update'),
	'callPurposes.create': outreachSchemaEntry('callPurposes.create'),
	'callPurposes.delete': outreachSchemaEntry('callPurposes.delete'),
	'callPurposes.get': outreachSchemaEntry('callPurposes.get'),
	'callPurposes.list': outreachSchemaEntry('callPurposes.list'),
	'callPurposes.update': outreachSchemaEntry('callPurposes.update'),
	'calls.create': outreachSchemaEntry('calls.create'),
	'calls.delete': outreachSchemaEntry('calls.delete'),
	'calls.get': outreachSchemaEntry('calls.get'),
	'calls.list': outreachSchemaEntry('calls.list'),
	'complianceRequests.create': outreachSchemaEntry('complianceRequests.create'),
	'complianceRequests.get': outreachSchemaEntry('complianceRequests.get'),
	'complianceRequests.list': outreachSchemaEntry('complianceRequests.list'),
	'contentCategories.create': outreachSchemaEntry('contentCategories.create'),
	'contentCategories.delete': outreachSchemaEntry('contentCategories.delete'),
	'contentCategories.get': outreachSchemaEntry('contentCategories.get'),
	'contentCategories.list': outreachSchemaEntry('contentCategories.list'),
	'contentCategories.update': outreachSchemaEntry('contentCategories.update'),
	'contentCategoryMemberships.create': outreachSchemaEntry(
		'contentCategoryMemberships.create',
	),
	'contentCategoryMemberships.delete': outreachSchemaEntry(
		'contentCategoryMemberships.delete',
	),
	'contentCategoryMemberships.get': outreachSchemaEntry(
		'contentCategoryMemberships.get',
	),
	'contentCategoryMemberships.list': outreachSchemaEntry(
		'contentCategoryMemberships.list',
	),
	'contentCategoryOwnerships.create': outreachSchemaEntry(
		'contentCategoryOwnerships.create',
	),
	'contentCategoryOwnerships.delete': outreachSchemaEntry(
		'contentCategoryOwnerships.delete',
	),
	'contentCategoryOwnerships.list': outreachSchemaEntry(
		'contentCategoryOwnerships.list',
	),
	'duties.list': outreachSchemaEntry('duties.list'),
	'emailAddresses.create': outreachSchemaEntry('emailAddresses.create'),
	'emailAddresses.delete': outreachSchemaEntry('emailAddresses.delete'),
	'emailAddresses.get': outreachSchemaEntry('emailAddresses.get'),
	'emailAddresses.list': outreachSchemaEntry('emailAddresses.list'),
	'emailAddresses.update': outreachSchemaEntry('emailAddresses.update'),
	'events.get': outreachSchemaEntry('events.get'),
	'events.list': outreachSchemaEntry('events.list'),
	'favorites.create': outreachSchemaEntry('favorites.create'),
	'favorites.delete': outreachSchemaEntry('favorites.delete'),
	'favorites.get': outreachSchemaEntry('favorites.get'),
	'favorites.list': outreachSchemaEntry('favorites.list'),
	'imports.bulkUpsert': outreachSchemaEntry('imports.bulkUpsert'),
	'imports.generateUploadLink': outreachSchemaEntry(
		'imports.generateUploadLink',
	),
	'imports.get': outreachSchemaEntry('imports.get'),
	'imports.importAccounts': outreachSchemaEntry('imports.importAccounts'),
	'imports.importProspects': outreachSchemaEntry('imports.importProspects'),
	'imports.upsertCustomObjects': outreachSchemaEntry(
		'imports.upsertCustomObjects',
	),
	'imports.validateUpload': outreachSchemaEntry('imports.validateUpload'),
	'kaiaRecordings.get': outreachSchemaEntry('kaiaRecordings.get'),
	'kaiaRecordings.list': outreachSchemaEntry('kaiaRecordings.list'),
	'kaiaVoiceImports.create': outreachSchemaEntry('kaiaVoiceImports.create'),
	'mailAliases.get': outreachSchemaEntry('mailAliases.get'),
	'mailAliases.list': outreachSchemaEntry('mailAliases.list'),
	'mailboxes.create': outreachSchemaEntry('mailboxes.create'),
	'mailboxes.delete': outreachSchemaEntry('mailboxes.delete'),
	'mailboxes.get': outreachSchemaEntry('mailboxes.get'),
	'mailboxes.linkEwsMasterAccount': outreachSchemaEntry(
		'mailboxes.linkEwsMasterAccount',
	),
	'mailboxes.list': outreachSchemaEntry('mailboxes.list'),
	'mailboxes.testSend': outreachSchemaEntry('mailboxes.testSend'),
	'mailboxes.testSync': outreachSchemaEntry('mailboxes.testSync'),
	'mailboxes.unlinkEwsMasterAccount': outreachSchemaEntry(
		'mailboxes.unlinkEwsMasterAccount',
	),
	'mailboxes.update': outreachSchemaEntry('mailboxes.update'),
	'mailings.create': outreachSchemaEntry('mailings.create'),
	'mailings.get': outreachSchemaEntry('mailings.get'),
	'mailings.list': outreachSchemaEntry('mailings.list'),
	'opportunities.create': outreachSchemaEntry('opportunities.create'),
	'opportunities.delete': outreachSchemaEntry('opportunities.delete'),
	'opportunities.get': outreachSchemaEntry('opportunities.get'),
	'opportunities.list': outreachSchemaEntry('opportunities.list'),
	'opportunities.update': outreachSchemaEntry('opportunities.update'),
	'opportunityProspectRoles.create': outreachSchemaEntry(
		'opportunityProspectRoles.create',
	),
	'opportunityProspectRoles.delete': outreachSchemaEntry(
		'opportunityProspectRoles.delete',
	),
	'opportunityProspectRoles.get': outreachSchemaEntry(
		'opportunityProspectRoles.get',
	),
	'opportunityProspectRoles.list': outreachSchemaEntry(
		'opportunityProspectRoles.list',
	),
	'opportunityProspectRoles.update': outreachSchemaEntry(
		'opportunityProspectRoles.update',
	),
	'opportunityStages.create': outreachSchemaEntry('opportunityStages.create'),
	'opportunityStages.delete': outreachSchemaEntry('opportunityStages.delete'),
	'opportunityStages.get': outreachSchemaEntry('opportunityStages.get'),
	'opportunityStages.list': outreachSchemaEntry('opportunityStages.list'),
	'opportunityStages.update': outreachSchemaEntry('opportunityStages.update'),
	'orgSettings.get': outreachSchemaEntry('orgSettings.get'),
	'orgSettings.update': outreachSchemaEntry('orgSettings.update'),
	'personas.create': outreachSchemaEntry('personas.create'),
	'personas.delete': outreachSchemaEntry('personas.delete'),
	'personas.get': outreachSchemaEntry('personas.get'),
	'personas.list': outreachSchemaEntry('personas.list'),
	'personas.update': outreachSchemaEntry('personas.update'),
	'phoneNumbers.create': outreachSchemaEntry('phoneNumbers.create'),
	'phoneNumbers.delete': outreachSchemaEntry('phoneNumbers.delete'),
	'phoneNumbers.get': outreachSchemaEntry('phoneNumbers.get'),
	'phoneNumbers.list': outreachSchemaEntry('phoneNumbers.list'),
	'phoneNumbers.update': outreachSchemaEntry('phoneNumbers.update'),
	'products.create': outreachSchemaEntry('products.create'),
	'products.delete': outreachSchemaEntry('products.delete'),
	'products.get': outreachSchemaEntry('products.get'),
	'products.list': outreachSchemaEntry('products.list'),
	'products.update': outreachSchemaEntry('products.update'),
	'profiles.create': outreachSchemaEntry('profiles.create'),
	'profiles.delete': outreachSchemaEntry('profiles.delete'),
	'profiles.get': outreachSchemaEntry('profiles.get'),
	'profiles.list': outreachSchemaEntry('profiles.list'),
	'profiles.update': outreachSchemaEntry('profiles.update'),
	'prospectNotes.create': outreachSchemaEntry('prospectNotes.create'),
	'prospectNotes.delete': outreachSchemaEntry('prospectNotes.delete'),
	'prospectNotes.get': outreachSchemaEntry('prospectNotes.get'),
	'prospectNotes.list': outreachSchemaEntry('prospectNotes.list'),
	'prospectNotes.update': outreachSchemaEntry('prospectNotes.update'),
	'prospects.create': outreachSchemaEntry('prospects.create'),
	'prospects.delete': outreachSchemaEntry('prospects.delete'),
	'prospects.get': outreachSchemaEntry('prospects.get'),
	'prospects.list': outreachSchemaEntry('prospects.list'),
	'prospects.update': outreachSchemaEntry('prospects.update'),
	'purchases.create': outreachSchemaEntry('purchases.create'),
	'purchases.delete': outreachSchemaEntry('purchases.delete'),
	'purchases.get': outreachSchemaEntry('purchases.get'),
	'purchases.list': outreachSchemaEntry('purchases.list'),
	'purchases.update': outreachSchemaEntry('purchases.update'),
	'recipients.create': outreachSchemaEntry('recipients.create'),
	'recipients.delete': outreachSchemaEntry('recipients.delete'),
	'recipients.get': outreachSchemaEntry('recipients.get'),
	'recipients.list': outreachSchemaEntry('recipients.list'),
	'recipients.update': outreachSchemaEntry('recipients.update'),
	'roles.create': outreachSchemaEntry('roles.create'),
	'roles.delete': outreachSchemaEntry('roles.delete'),
	'roles.get': outreachSchemaEntry('roles.get'),
	'roles.list': outreachSchemaEntry('roles.list'),
	'roles.update': outreachSchemaEntry('roles.update'),
	'rulesets.create': outreachSchemaEntry('rulesets.create'),
	'rulesets.delete': outreachSchemaEntry('rulesets.delete'),
	'rulesets.get': outreachSchemaEntry('rulesets.get'),
	'rulesets.list': outreachSchemaEntry('rulesets.list'),
	'rulesets.update': outreachSchemaEntry('rulesets.update'),
	'sequenceStates.create': outreachSchemaEntry('sequenceStates.create'),
	'sequenceStates.delete': outreachSchemaEntry('sequenceStates.delete'),
	'sequenceStates.finish': outreachSchemaEntry('sequenceStates.finish'),
	'sequenceStates.get': outreachSchemaEntry('sequenceStates.get'),
	'sequenceStates.list': outreachSchemaEntry('sequenceStates.list'),
	'sequenceStates.pause': outreachSchemaEntry('sequenceStates.pause'),
	'sequenceStates.resume': outreachSchemaEntry('sequenceStates.resume'),
	'sequenceSteps.create': outreachSchemaEntry('sequenceSteps.create'),
	'sequenceSteps.get': outreachSchemaEntry('sequenceSteps.get'),
	'sequenceSteps.list': outreachSchemaEntry('sequenceSteps.list'),
	'sequenceSteps.update': outreachSchemaEntry('sequenceSteps.update'),
	'sequenceTemplates.activate': outreachSchemaEntry(
		'sequenceTemplates.activate',
	),
	'sequenceTemplates.create': outreachSchemaEntry('sequenceTemplates.create'),
	'sequenceTemplates.deactivate': outreachSchemaEntry(
		'sequenceTemplates.deactivate',
	),
	'sequenceTemplates.delete': outreachSchemaEntry('sequenceTemplates.delete'),
	'sequenceTemplates.get': outreachSchemaEntry('sequenceTemplates.get'),
	'sequenceTemplates.list': outreachSchemaEntry('sequenceTemplates.list'),
	'sequenceTemplates.update': outreachSchemaEntry('sequenceTemplates.update'),
	'sequences.activate': outreachSchemaEntry('sequences.activate'),
	'sequences.create': outreachSchemaEntry('sequences.create'),
	'sequences.deactivate': outreachSchemaEntry('sequences.deactivate'),
	'sequences.delete': outreachSchemaEntry('sequences.delete'),
	'sequences.get': outreachSchemaEntry('sequences.get'),
	'sequences.list': outreachSchemaEntry('sequences.list'),
	'sequences.lock': outreachSchemaEntry('sequences.lock'),
	'sequences.unlock': outreachSchemaEntry('sequences.unlock'),
	'sequences.update': outreachSchemaEntry('sequences.update'),
	'snippets.create': outreachSchemaEntry('snippets.create'),
	'snippets.delete': outreachSchemaEntry('snippets.delete'),
	'snippets.get': outreachSchemaEntry('snippets.get'),
	'snippets.list': outreachSchemaEntry('snippets.list'),
	'snippets.update': outreachSchemaEntry('snippets.update'),
	'stages.create': outreachSchemaEntry('stages.create'),
	'stages.delete': outreachSchemaEntry('stages.delete'),
	'stages.get': outreachSchemaEntry('stages.get'),
	'stages.list': outreachSchemaEntry('stages.list'),
	'stages.update': outreachSchemaEntry('stages.update'),
	'taskDispositions.create': outreachSchemaEntry('taskDispositions.create'),
	'taskDispositions.delete': outreachSchemaEntry('taskDispositions.delete'),
	'taskDispositions.get': outreachSchemaEntry('taskDispositions.get'),
	'taskDispositions.list': outreachSchemaEntry('taskDispositions.list'),
	'taskDispositions.update': outreachSchemaEntry('taskDispositions.update'),
	'taskPriorities.get': outreachSchemaEntry('taskPriorities.get'),
	'taskPriorities.list': outreachSchemaEntry('taskPriorities.list'),
	'taskPurposes.create': outreachSchemaEntry('taskPurposes.create'),
	'taskPurposes.delete': outreachSchemaEntry('taskPurposes.delete'),
	'taskPurposes.get': outreachSchemaEntry('taskPurposes.get'),
	'taskPurposes.list': outreachSchemaEntry('taskPurposes.list'),
	'taskPurposes.update': outreachSchemaEntry('taskPurposes.update'),
	'tasks.advance': outreachSchemaEntry('tasks.advance'),
	'tasks.create': outreachSchemaEntry('tasks.create'),
	'tasks.delete': outreachSchemaEntry('tasks.delete'),
	'tasks.deliver': outreachSchemaEntry('tasks.deliver'),
	'tasks.get': outreachSchemaEntry('tasks.get'),
	'tasks.list': outreachSchemaEntry('tasks.list'),
	'tasks.logMeetInPerson': outreachSchemaEntry('tasks.logMeetInPerson'),
	'tasks.markComplete': outreachSchemaEntry('tasks.markComplete'),
	'tasks.reassignOwner': outreachSchemaEntry('tasks.reassignOwner'),
	'tasks.reschedule': outreachSchemaEntry('tasks.reschedule'),
	'tasks.snooze': outreachSchemaEntry('tasks.snooze'),
	'tasks.update': outreachSchemaEntry('tasks.update'),
	'tasks.updateNote': outreachSchemaEntry('tasks.updateNote'),
	'tasks.updateOpportunityAssociation': outreachSchemaEntry(
		'tasks.updateOpportunityAssociation',
	),
	'teams.create': outreachSchemaEntry('teams.create'),
	'teams.delete': outreachSchemaEntry('teams.delete'),
	'teams.get': outreachSchemaEntry('teams.get'),
	'teams.list': outreachSchemaEntry('teams.list'),
	'teams.update': outreachSchemaEntry('teams.update'),
	'templates.create': outreachSchemaEntry('templates.create'),
	'templates.delete': outreachSchemaEntry('templates.delete'),
	'templates.get': outreachSchemaEntry('templates.get'),
	'templates.list': outreachSchemaEntry('templates.list'),
	'templates.update': outreachSchemaEntry('templates.update'),
	'users.create': outreachSchemaEntry('users.create'),
	'users.get': outreachSchemaEntry('users.get'),
	'users.list': outreachSchemaEntry('users.list'),
	'users.update': outreachSchemaEntry('users.update'),
	'webhooks.create': outreachSchemaEntry('webhooks.create'),
	'webhooks.delete': outreachSchemaEntry('webhooks.delete'),
	'webhooks.get': outreachSchemaEntry('webhooks.get'),
	'webhooks.list': outreachSchemaEntry('webhooks.list'),
	'webhooks.update': outreachSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof outreachEndpointsNested>;

export const outreachEndpointMeta = {
	'accountNotes.create': {
		riskLevel: 'write',
		description: 'Create a New Account Note. Notes related to accounts.',
	},
	'accountNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Account Note by ID. Deleting cannot be undone.',
	},
	'accountNotes.get': {
		riskLevel: 'read',
		description: 'Get an Account Note by ID. Notes related to accounts.',
	},
	'accountNotes.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Account Notes. Notes related to accounts.',
	},
	'accountNotes.update': {
		riskLevel: 'write',
		description:
			'Update an Account Note. Only the attributes and relationships sent change.',
	},
	'accounts.create': {
		riskLevel: 'write',
		description:
			'Create a New Account. A descriptor of a named company used to categorize prospects within an account-based sales approach.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Account by ID. Deleting cannot be undone.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description:
			'Get an Account by ID. A descriptor of a named company used to categorize prospects within an account-based sales approach.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Accounts. A descriptor of a named company used to categorize prospects within an account-based sales approach.',
	},
	'accounts.update': {
		riskLevel: 'write',
		description:
			'Update an Account. Only the attributes and relationships sent change.',
	},
	'auditLogs.list': {
		riskLevel: 'read',
		description:
			"Get a Collection of Audit Logs. Audit log events are usually kept for 90 days. Each event names its `eventName` (e.g. `login`, `user_created`, `sequence_updated`); Outreach's API reference lists every event type.",
	},
	'batchItems.get': {
		riskLevel: 'read',
		description:
			'Get a Batch Item by ID. A record associated with a batch in which a particular action was performed.',
	},
	'batchItems.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Batch Items. A record associated with a batch in which a particular action was performed.',
	},
	'batches.addAccountAssignments': {
		riskLevel: 'destructive',
		description:
			'Adds assignments to the accounts targeted by the query parameters (default: ALL) using the {userIds} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.addAccountTags': {
		riskLevel: 'destructive',
		description:
			'Adds tags to the accounts targeted by the query parameters (default: ALL) using the {tags} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.addProspectAssignments': {
		riskLevel: 'destructive',
		description:
			'Adds assignments to the prospects targeted by the query parameters (default: ALL) using the {userIds} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.addProspectTags': {
		riskLevel: 'destructive',
		description:
			'Adds tags to the prospects targeted by the query parameters (default: ALL) using the {tags} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.addProspectsToSequence': {
		riskLevel: 'destructive',
		description:
			'Add Prospects To Sequence. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.assignAccountOwner': {
		riskLevel: 'destructive',
		description:
			'assign an user with {ownerId} as owner to all the targeted accounts. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.assignProspectAccount': {
		riskLevel: 'destructive',
		description:
			'Sets the account to the prospects targeted by the query parameters (default: ALL) using the {accountId} which specifies the account to add to the prospects. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.assignProspectOpportunity': {
		riskLevel: 'destructive',
		description:
			'Sets the opportunity to the prospects targeted by the query parameters (default: ALL) using the {opportunityId} which specifies the account to add to the prospects. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.assignProspectOwner': {
		riskLevel: 'destructive',
		description:
			'assign an user with {ownerId} as owner to all the targeted prospects. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.cancel': {
		riskLevel: 'write',
		description:
			'Action to call to cancel the batch. Cancels a bulk action and stops processing its items.',
	},
	'batches.confirm': {
		riskLevel: 'destructive',
		description:
			"Action to call to confirm the batch. Starts a bulk action that is waiting for confirmation (state `confirming`); pass `actionParams.confirmedCount` (the batch's `confirmCount`) when `confirmedCountRequired` is true.",
	},
	'batches.deleteAccounts': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the accounts targeted by the query parameters (default: ALL). Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.deleteCustomObjects': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Action to delete custom objects of type selected by the query parameter {objectName}. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.deleteProspects': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the prospects targeted by the query parameters (default: ALL). Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.finishProspectSequences': {
		riskLevel: 'destructive',
		description:
			'For all prospects targeted by the query parameters (default: ALL), attempt to finish the associated prospect sequence. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.get': {
		riskLevel: 'read',
		description:
			'Get a Batch by ID. A group of records (Prospect, Account, etc.) in which the same particular action was performed.',
	},
	'batches.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Batches. A group of records (Prospect, Account, etc.) in which the same particular action was performed.',
	},
	'batches.modifyAccounts': {
		riskLevel: 'destructive',
		description:
			'Modifies the accounts targeted by the query parameters (default: ALL) using the {field: value, ...} pairs passed in request body. Alternative request body for a single field modification is also supported: ``` { "data": { "attributes": { "fieldName": "string", "fieldValue": "string", "ids": [0] } }, "type": "string" } ```. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.modifyCustomObjects': {
		riskLevel: 'destructive',
		description:
			'Action to modify custom objects of type selected by the query parameter {objectName}. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.modifyProspects': {
		riskLevel: 'destructive',
		description:
			'Modifies the prospects targeted by the query parameters (default: ALL) using the {field: value, ...} pairs passed in request body Alternative request body for a single field modification is also supported: ``` { "data": { "attributes": { "fieldName": "string", "fieldValue": "string", "ids": [0] } }, "type": "string" } ```. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.pauseProspectSequences': {
		riskLevel: 'destructive',
		description:
			'For all prospects targeted by the query parameters (default: ALL), attempt to pause the associated prospect sequence. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.removeAccountAssignments': {
		riskLevel: 'destructive',
		description:
			'Removes assignments from the accounts targeted by the query parameters (default: ALL) using the {userIds} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.removeAccountTags': {
		riskLevel: 'destructive',
		description:
			'Removes tags from the accounts targeted by the query parameters (default: ALL) using the {tags} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.removeAllAccountAssignments': {
		riskLevel: 'destructive',
		description:
			'Removes all assignments from the accounts targeted by the query parameters (default: ALL). Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.removeAllProspectAssignments': {
		riskLevel: 'destructive',
		description:
			'Removes all assignments from the prospects targeted by the query parameters (default: ALL). Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.removeProspectAssignments': {
		riskLevel: 'destructive',
		description:
			'Removes assignments from the prospects targeted by the query parameters (default: ALL) using the {userIds} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'batches.removeProspectTags': {
		riskLevel: 'destructive',
		description:
			'Removes tags from the prospects targeted by the query parameters (default: ALL) using the {tags} array of strings passed in request body. Bulk action: it runs on the records `actionParams.filter` matches, or on ALL records it applies to when there is no filter; returns a batch (poll batches.get) that waits in `confirming` unless `actionParams.skipConfirmation` is true.',
	},
	'callDispositions.create': {
		riskLevel: 'write',
		description:
			'Create a New Call Disposition. A ready-made collection of call dispositions that help categorize your call logs.',
	},
	'callDispositions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Call Disposition by ID. Deleting cannot be undone.',
	},
	'callDispositions.get': {
		riskLevel: 'read',
		description:
			'Get a Call Disposition by ID. A ready-made collection of call dispositions that help categorize your call logs.',
	},
	'callDispositions.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Call Dispositions. A ready-made collection of call dispositions that help categorize your call logs.',
	},
	'callDispositions.update': {
		riskLevel: 'write',
		description:
			'Update a Call Disposition. Only the attributes and relationships sent change.',
	},
	'callPurposes.create': {
		riskLevel: 'write',
		description:
			'Create a New Call Purpose. A ready-made collection of call purposes that help categorize your call logs.',
	},
	'callPurposes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Call Purpose by ID. Deleting cannot be undone.',
	},
	'callPurposes.get': {
		riskLevel: 'read',
		description:
			'Get a Call Purpose by ID. A ready-made collection of call purposes that help categorize your call logs.',
	},
	'callPurposes.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Call Purposes. A ready-made collection of call purposes that help categorize your call logs.',
	},
	'callPurposes.update': {
		riskLevel: 'write',
		description:
			'Update a Call Purpose. Only the attributes and relationships sent change.',
	},
	'calls.create': {
		riskLevel: 'write',
		description:
			'Create a New Call. A log of an inbound or outbound call made with a prospect.',
	},
	'calls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Call by ID. Deleting cannot be undone.',
	},
	'calls.get': {
		riskLevel: 'read',
		description:
			'Get a Call by ID. A log of an inbound or outbound call made with a prospect.',
	},
	'calls.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Calls. A log of an inbound or outbound call made with a prospect.',
	},
	'complianceRequests.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"This is a non-standard case please read [this section](/api/common-patterns/#create-compliance-requests). Deletes a person's personal data from Outreach (GDPR request); it cannot be undone.",
	},
	'complianceRequests.get': {
		riskLevel: 'read',
		description:
			"Get a Compliance Request by ID. A regulatory request to delete or export an individual's PII.",
	},
	'complianceRequests.list': {
		riskLevel: 'read',
		description:
			"Get a Collection of Compliance Requests. A regulatory request to delete or export an individual's PII.",
	},
	'contentCategories.create': {
		riskLevel: 'write',
		description:
			'Create a New Content Category. Content can be grouped into content categories to help discoverability.',
	},
	'contentCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Content Category by ID. Deleting cannot be undone.',
	},
	'contentCategories.get': {
		riskLevel: 'read',
		description:
			'Get a Content Category by ID. Content can be grouped into content categories to help discoverability.',
	},
	'contentCategories.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Content Categories. Content can be grouped into content categories to help discoverability.',
	},
	'contentCategories.update': {
		riskLevel: 'write',
		description:
			'Update a Content Category. Only the attributes and relationships sent change.',
	},
	'contentCategoryMemberships.create': {
		riskLevel: 'write',
		description:
			'Create a New Content Category Membership. A record that maps content (e.g. a sequence) to a content category.',
	},
	'contentCategoryMemberships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Content Category Membership by ID. Deleting cannot be undone.',
	},
	'contentCategoryMemberships.get': {
		riskLevel: 'read',
		description:
			'Get a Content Category Membership by ID. A record that maps content (e.g. a sequence) to a content category.',
	},
	'contentCategoryMemberships.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Content Category Memberships. A record that maps content (e.g. a sequence) to a content category.',
	},
	'contentCategoryOwnerships.create': {
		riskLevel: 'write',
		description:
			'Create a New Content Category Ownership. A record that maps content categories to owners. This allows categories to be linked to one or more teams.',
	},
	'contentCategoryOwnerships.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Content Category Ownership by ID. Deleting cannot be undone.',
	},
	'contentCategoryOwnerships.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Content Category Ownerships. A record that maps content categories to owners. This allows categories to be linked to one or more teams.',
	},
	'duties.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Duties. An Outreach-suggested role or job duty played by a user in their organization.',
	},
	'emailAddresses.create': {
		riskLevel: 'write',
		description: "Create a New Email Address. A prospect's email address.",
	},
	'emailAddresses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Email Address by ID. Deleting cannot be undone.',
	},
	'emailAddresses.get': {
		riskLevel: 'read',
		description: "Get an Email Address by ID. A prospect's email address.",
	},
	'emailAddresses.list': {
		riskLevel: 'read',
		description:
			"Get a Collection of Email Addresses. A prospect's email address.",
	},
	'emailAddresses.update': {
		riskLevel: 'write',
		description:
			'Update an Email Address. Only the attributes and relationships sent change.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			"Get an Event by ID. Application events, capturing details around the initiator, recipient, etc. Each event names its `eventName` (e.g. `login`, `user_created`, `sequence_updated`); Outreach's API reference lists every event type.",
	},
	'events.list': {
		riskLevel: 'read',
		description:
			"Get a Collection of Events. Application events, capturing details around the initiator, recipient, etc. Each event names its `eventName` (e.g. `login`, `user_created`, `sequence_updated`); Outreach's API reference lists every event type.",
	},
	'favorites.create': {
		riskLevel: 'write',
		description:
			'Create a New Favorite. A record (Prospect, Account, Sequence, etc.) favorited by a particular user.',
	},
	'favorites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Favorite by ID. Deleting cannot be undone.',
	},
	'favorites.get': {
		riskLevel: 'read',
		description:
			'Get a Favorite by ID. A record (Prospect, Account, Sequence, etc.) favorited by a particular user.',
	},
	'favorites.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Favorites. A record (Prospect, Account, Sequence, etc.) favorited by a particular user.',
	},
	'imports.bulkUpsert': {
		riskLevel: 'destructive',
		description:
			"This is the action to sync multiple API v2 objects to Outreach tablesBulk upsert uses a record's `data.id` attribute to determine uniqueness.The provided dupe method will be applied during processing of records that already exist in Outreach. Imports and overwrites people's records in bulk.",
	},
	'imports.generateUploadLink': {
		riskLevel: 'destructive',
		description:
			'### Upload Action Generates a link, an URL at which the file should be uploaded, and a storage key, a reference for the upload. Returns a presigned S3 `uploadUrl` with `uploadHeaders` and the `storageKey` to pass to an import action after uploading the CSV there. Answers a presigned upload URL that works for anyone holding it until it expires.',
	},
	'imports.get': {
		riskLevel: 'read',
		description:
			'Get an Import by ID. An operation that imports data into Outreach.',
	},
	'imports.importAccounts': {
		riskLevel: 'destructive',
		description:
			"This is the action to import an uploaded file into account's table. Accounts have `customId` as a unique field. If you upload a file with unique fields that already exist in Outreach database, the dupe method will be applied. Imports and overwrites people's records in bulk.",
	},
	'imports.importProspects': {
		riskLevel: 'destructive',
		description:
			"This is the action to import an uploaded file into prospect's table Prospects have `externalId` as a unique field. If you upload a file with unique fields that already exist in Outreach database, the dupe method will be applied. Imports and overwrites people's records in bulk.",
	},
	'imports.upsertCustomObjects': {
		riskLevel: 'destructive',
		description:
			"This is the action to upsert records of a custom object. Bulk upsert uses a record's `data.id` attribute to determine uniqueness. The provided dupe method will be applied during processing of records that already exist in Outreach. Imports and overwrites people's records in bulk.",
	},
	'imports.validateUpload': {
		riskLevel: 'read',
		description: '### Validate Upload Action Validates the uploaded file.',
	},
	'kaiaRecordings.get': {
		riskLevel: 'read',
		description: 'Get a Kaia Recording by ID.',
	},
	'kaiaRecordings.list': {
		riskLevel: 'read',
		description: 'Get a Collection of Kaia Recordings.',
	},
	'kaiaVoiceImports.create': {
		riskLevel: 'destructive',
		description:
			'Create a New Kaia Voice Import. Import third party recording. Prerequisite is CreateCall API should be called before. The recording must be a 2-channel (stereo) WAV file — mono audio is not supported. See the `metadata` attribute for how to specify which channel is the seller vs. the buyer. Uploads a call recording (voice data) for Kaia to transcribe.',
	},
	'mailAliases.get': {
		riskLevel: 'read',
		description:
			'Get a Mail Alias by ID. Alternative email name for a mailbox.',
	},
	'mailAliases.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Mail Aliases. Alternative email name for a mailbox.',
	},
	'mailboxes.create': {
		riskLevel: 'destructive',
		description:
			'Create a New Mailbox. A representation of an email mailbox, used within the application for sending and syncing emails. Takes mailbox credentials (password, smtpPassword, sendgridApiKey).',
	},
	'mailboxes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Mailbox by ID. Deleting cannot be undone.',
	},
	'mailboxes.get': {
		riskLevel: 'read',
		description:
			'Get a Mailbox by ID. A representation of an email mailbox, used within the application for sending and syncing emails.',
	},
	'mailboxes.linkEwsMasterAccount': {
		riskLevel: 'destructive',
		description:
			'Link mailbox with EWS master account. Links the mailbox to an Exchange master account (access to mail).',
	},
	'mailboxes.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Mailboxes. A representation of an email mailbox, used within the application for sending and syncing emails.',
	},
	'mailboxes.testSend': {
		riskLevel: 'destructive',
		description:
			'Test if sending emails works from this mailbox. Sends a test email from the mailbox.',
	},
	'mailboxes.testSync': {
		riskLevel: 'read',
		description: 'Test if syncing emails works from this mailbox.',
	},
	'mailboxes.unlinkEwsMasterAccount': {
		riskLevel: 'destructive',
		description:
			'Unlink EWS master account from mailbox. Unlinks the mailbox from its Exchange master account (access to mail).',
	},
	'mailboxes.update': {
		riskLevel: 'destructive',
		description:
			'Update a Mailbox. Takes mailbox credentials (password, smtpPassword, sendgridApiKey). Only the attributes and relationships sent change.',
	},
	'mailings.create': {
		riskLevel: 'destructive',
		description:
			'Create a New Mailing. A representation of a platform-related email. Creating a mailing schedules (or sends) an email to the prospect.',
	},
	'mailings.get': {
		riskLevel: 'read',
		description:
			'Get a Mailing by ID. A representation of a platform-related email.',
	},
	'mailings.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Mailings. A representation of a platform-related email.',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description:
			'Create a New Opportunity. An opportunity for a sale or pending deal. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance.',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Opportunity by ID. Deleting cannot be undone.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description:
			'Get an Opportunity by ID. An opportunity for a sale or pending deal. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Opportunities. An opportunity for a sale or pending deal. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance.',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description:
			'Update an Opportunity. Only the attributes and relationships sent change.',
	},
	'opportunityProspectRoles.create': {
		riskLevel: 'write',
		description:
			"Create a New Opportunity Prospect Role. A prospect's role and association with an opportunity.",
	},
	'opportunityProspectRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Opportunity Prospect Role by ID. Deleting cannot be undone.',
	},
	'opportunityProspectRoles.get': {
		riskLevel: 'read',
		description:
			"Get an Opportunity Prospect Role by ID. A prospect's role and association with an opportunity.",
	},
	'opportunityProspectRoles.list': {
		riskLevel: 'read',
		description:
			"Get a Collection of Opportunity Prospect Roles. A prospect's role and association with an opportunity.",
	},
	'opportunityProspectRoles.update': {
		riskLevel: 'write',
		description:
			'Update an Opportunity Prospect Role. Only the attributes and relationships sent change.',
	},
	'opportunityStages.create': {
		riskLevel: 'write',
		description:
			'Create a New Opportunity Stage. The stage an opportunity is in. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance.',
	},
	'opportunityStages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Opportunity Stage by ID. Deleting cannot be undone.',
	},
	'opportunityStages.get': {
		riskLevel: 'read',
		description:
			'Get an Opportunity Stage by ID. The stage an opportunity is in. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance.',
	},
	'opportunityStages.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Opportunity Stages. The stage an opportunity is in. Requires the Opportunities SKU to be enabled in order to have access. Please contact support for more assistance.',
	},
	'opportunityStages.update': {
		riskLevel: 'write',
		description:
			'Update an Opportunity Stage. Only the attributes and relationships sent change.',
	},
	'orgSettings.get': {
		riskLevel: 'read',
		description:
			'Get an Org Setting by ID. The collection of settings for an Org.',
	},
	'orgSettings.update': {
		riskLevel: 'destructive',
		description:
			'Update an Org Setting. Changes the org-wide email exclusion lists. Only the attributes and relationships sent change.',
	},
	'personas.create': {
		riskLevel: 'write',
		description:
			'Create a New Persona. A descriptor of a person, used for categorizing Prospects.',
	},
	'personas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Persona by ID. Deleting cannot be undone.',
	},
	'personas.get': {
		riskLevel: 'read',
		description:
			'Get a Persona by ID. A descriptor of a person, used for categorizing Prospects.',
	},
	'personas.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Personas. A descriptor of a person, used for categorizing Prospects.',
	},
	'personas.update': {
		riskLevel: 'write',
		description:
			'Update a Persona. Only the attributes and relationships sent change.',
	},
	'phoneNumbers.create': {
		riskLevel: 'write',
		description: "Create a New Phone Number. A prospect's phone number.",
	},
	'phoneNumbers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Phone Number by ID. Deleting cannot be undone.',
	},
	'phoneNumbers.get': {
		riskLevel: 'read',
		description: "Get a Phone Number by ID. A prospect's phone number.",
	},
	'phoneNumbers.list': {
		riskLevel: 'read',
		description:
			"Get a Collection of Phone Numbers. A prospect's phone number.",
	},
	'phoneNumbers.update': {
		riskLevel: 'write',
		description:
			'Update a Phone Number. Only the attributes and relationships sent change.',
	},
	'products.create': {
		riskLevel: 'write',
		description:
			'Create a New Product. Contains all the list of products and maintained by the admin.',
	},
	'products.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Product by ID. Deleting cannot be undone.',
	},
	'products.get': {
		riskLevel: 'read',
		description:
			'Get a Product by ID. Contains all the list of products and maintained by the admin.',
	},
	'products.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Products. Contains all the list of products and maintained by the admin.',
	},
	'products.update': {
		riskLevel: 'write',
		description:
			'Update a Product. Only the attributes and relationships sent change.',
	},
	'profiles.create': {
		riskLevel: 'destructive',
		description:
			'Create a New Profile. Controls what you can see and do within Outreach.',
	},
	'profiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Profile by ID. Deleting cannot be undone.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description:
			'Get a Profile by ID. Controls what you can see and do within Outreach.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Profiles. Controls what you can see and do within Outreach.',
	},
	'profiles.update': {
		riskLevel: 'destructive',
		description:
			'Update a Profile. Only the attributes and relationships sent change.',
	},
	'prospectNotes.create': {
		riskLevel: 'write',
		description: 'Create a New Prospect Note. Notes related to prospects.',
	},
	'prospectNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Prospect Note by ID. Deleting cannot be undone.',
	},
	'prospectNotes.get': {
		riskLevel: 'read',
		description: 'Get a Prospect Note by ID. Notes related to prospects.',
	},
	'prospectNotes.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Prospect Notes. Notes related to prospects.',
	},
	'prospectNotes.update': {
		riskLevel: 'write',
		description:
			'Update a Prospect Note. Only the attributes and relationships sent change.',
	},
	'prospects.create': {
		riskLevel: 'write',
		description: 'Create a New Prospect. A descriptor of a person.',
	},
	'prospects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Prospect by ID. Deleting cannot be undone.',
	},
	'prospects.get': {
		riskLevel: 'read',
		description: 'Get a Prospect by ID. A descriptor of a person.',
	},
	'prospects.list': {
		riskLevel: 'read',
		description: 'Get a Collection of Prospects. A descriptor of a person.',
	},
	'prospects.update': {
		riskLevel: 'write',
		description:
			'Update a Prospect. Only the attributes and relationships sent change.',
	},
	'purchases.create': {
		riskLevel: 'write',
		description:
			'Create a New Purchase. Contains all the list of products which are related to the accounts.',
	},
	'purchases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Purchase by ID. Deleting cannot be undone.',
	},
	'purchases.get': {
		riskLevel: 'read',
		description:
			'Get a Purchase by ID. Contains all the list of products which are related to the accounts.',
	},
	'purchases.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Purchases. Contains all the list of products which are related to the accounts.',
	},
	'purchases.update': {
		riskLevel: 'write',
		description:
			'Update a Purchase. Only the attributes and relationships sent change.',
	},
	'recipients.create': {
		riskLevel: 'write',
		description:
			'Create a New Recipient. Record for a recipient for some communication, such as email.',
	},
	'recipients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Recipient by ID. Deleting cannot be undone.',
	},
	'recipients.get': {
		riskLevel: 'read',
		description:
			'Get a Recipient by ID. Record for a recipient for some communication, such as email.',
	},
	'recipients.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Recipients. Record for a recipient for some communication, such as email.',
	},
	'recipients.update': {
		riskLevel: 'write',
		description:
			'Update a Recipient. Only the attributes and relationships sent change.',
	},
	'roles.create': {
		riskLevel: 'destructive',
		description:
			"Create a New Role. Where you fall within your organization's structure.",
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Role by ID. Deleting cannot be undone.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			"Get a Role by ID. Where you fall within your organization's structure.",
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			"Get a Collection of Roles. Where you fall within your organization's structure.",
	},
	'roles.update': {
		riskLevel: 'destructive',
		description:
			'Update a Role. Only the attributes and relationships sent change.',
	},
	'rulesets.create': {
		riskLevel: 'write',
		description:
			'Create a New Ruleset. A reusable set of behaviors to be applied to Sequences.',
	},
	'rulesets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Ruleset by ID. Deleting cannot be undone.',
	},
	'rulesets.get': {
		riskLevel: 'read',
		description:
			'Get a Ruleset by ID. A reusable set of behaviors to be applied to Sequences.',
	},
	'rulesets.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Rulesets. A reusable set of behaviors to be applied to Sequences.',
	},
	'rulesets.update': {
		riskLevel: 'write',
		description:
			'Update a Ruleset. Only the attributes and relationships sent change.',
	},
	'sequenceStates.create': {
		riskLevel: 'destructive',
		description:
			'Create a New Sequence State. A descriptor of a currently sequenced prospect, which includes relationships to its sequence, prospect and user. Adding a prospect to a sequence starts its automated emails and tasks.',
	},
	'sequenceStates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Sequence State by ID. Deleting cannot be undone.',
	},
	'sequenceStates.finish': {
		riskLevel: 'write',
		description: 'Finishes an active sequence state.',
	},
	'sequenceStates.get': {
		riskLevel: 'read',
		description:
			'Get a Sequence State by ID. A descriptor of a currently sequenced prospect, which includes relationships to its sequence, prospect and user.',
	},
	'sequenceStates.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Sequence States. A descriptor of a currently sequenced prospect, which includes relationships to its sequence, prospect and user.',
	},
	'sequenceStates.pause': {
		riskLevel: 'write',
		description: 'Pauses an active sequence state.',
	},
	'sequenceStates.resume': {
		riskLevel: 'destructive',
		description:
			'Resumes a paused sequence state. Resuming a sequence state restarts its automated emails.',
	},
	'sequenceSteps.create': {
		riskLevel: 'write',
		description:
			'Create a New Sequence Step. A descriptor of a single step within an automated sequence.',
	},
	'sequenceSteps.get': {
		riskLevel: 'read',
		description:
			'Get a Sequence Step by ID. A descriptor of a single step within an automated sequence.',
	},
	'sequenceSteps.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Sequence Steps. A descriptor of a single step within an automated sequence.',
	},
	'sequenceSteps.update': {
		riskLevel: 'write',
		description:
			'Update a Sequence Step. Only the attributes and relationships sent change.',
	},
	'sequenceTemplates.activate': {
		riskLevel: 'destructive',
		description:
			'Enable the sequence step associated with it. Activating a sequence template makes it send in the sequences that use it.',
	},
	'sequenceTemplates.create': {
		riskLevel: 'write',
		description:
			'Create a New Sequence Template. An object used to track which templates are in use by which sequence steps.',
	},
	'sequenceTemplates.deactivate': {
		riskLevel: 'write',
		description: 'Disable the sequence step associated with it.',
	},
	'sequenceTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Sequence Template by ID. Deleting cannot be undone.',
	},
	'sequenceTemplates.get': {
		riskLevel: 'read',
		description:
			'Get a Sequence Template by ID. An object used to track which templates are in use by which sequence steps.',
	},
	'sequenceTemplates.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Sequence Templates. An object used to track which templates are in use by which sequence steps.',
	},
	'sequenceTemplates.update': {
		riskLevel: 'write',
		description:
			'Update a Sequence Template. Only the attributes and relationships sent change.',
	},
	'sequences.activate': {
		riskLevel: 'destructive',
		description:
			'Enables the sequence. Activating a sequence starts sending its steps to every prospect in it.',
	},
	'sequences.create': {
		riskLevel: 'write',
		description:
			'Create a New Sequence. Leverage emailing within Sequences to engage each individual persona more effectively, and queue up the right actions at the right time.',
	},
	'sequences.deactivate': {
		riskLevel: 'write',
		description: 'Disables the sequence.',
	},
	'sequences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Sequence by ID. Deleting cannot be undone.',
	},
	'sequences.get': {
		riskLevel: 'read',
		description:
			'Get a Sequence by ID. Leverage emailing within Sequences to engage each individual persona more effectively, and queue up the right actions at the right time.',
	},
	'sequences.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Sequences. Leverage emailing within Sequences to engage each individual persona more effectively, and queue up the right actions at the right time.',
	},
	'sequences.lock': {
		riskLevel: 'write',
		description: 'Archives the sequence.',
	},
	'sequences.unlock': {
		riskLevel: 'write',
		description: 'Unarchives the sequence.',
	},
	'sequences.update': {
		riskLevel: 'write',
		description:
			'Update a Sequence. Only the attributes and relationships sent change.',
	},
	'snippets.create': {
		riskLevel: 'write',
		description:
			'Create a New Snippet. A piece of an email to be reused in multiple messages.',
	},
	'snippets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Snippet by ID. Deleting cannot be undone.',
	},
	'snippets.get': {
		riskLevel: 'read',
		description:
			'Get a Snippet by ID. A piece of an email to be reused in multiple messages.',
	},
	'snippets.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Snippets. A piece of an email to be reused in multiple messages.',
	},
	'snippets.update': {
		riskLevel: 'write',
		description:
			'Update a Snippet. Only the attributes and relationships sent change.',
	},
	'stages.create': {
		riskLevel: 'write',
		description:
			'Create a New Stage. A descriptor of the point in the process, used for categorizing Prospects.',
	},
	'stages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Stage by ID. Deleting cannot be undone.',
	},
	'stages.get': {
		riskLevel: 'read',
		description:
			'Get a Stage by ID. A descriptor of the point in the process, used for categorizing Prospects.',
	},
	'stages.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Stages. A descriptor of the point in the process, used for categorizing Prospects.',
	},
	'stages.update': {
		riskLevel: 'write',
		description:
			'Update a Stage. Only the attributes and relationships sent change.',
	},
	'taskDispositions.create': {
		riskLevel: 'write',
		description:
			'Create a New Task Disposition. A collection of task dispositions that help categorize your tasks.',
	},
	'taskDispositions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Task Disposition by ID. Deleting cannot be undone.',
	},
	'taskDispositions.get': {
		riskLevel: 'read',
		description:
			'Get a Task Disposition by ID. A collection of task dispositions that help categorize your tasks.',
	},
	'taskDispositions.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Task Dispositions. A collection of task dispositions that help categorize your tasks.',
	},
	'taskDispositions.update': {
		riskLevel: 'write',
		description:
			'Update a Task Disposition. Only the attributes and relationships sent change.',
	},
	'taskPriorities.get': {
		riskLevel: 'read',
		description:
			'Get a Task Priority by ID. A descriptor of importance used for categorizing Tasks.',
	},
	'taskPriorities.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Task Priorities. A descriptor of importance used for categorizing Tasks.',
	},
	'taskPurposes.create': {
		riskLevel: 'write',
		description:
			'Create a New Task Purpose. A collection of task purposes that help categorize your tasks.',
	},
	'taskPurposes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Task Purpose by ID. Deleting cannot be undone.',
	},
	'taskPurposes.get': {
		riskLevel: 'read',
		description:
			'Get a Task Purpose by ID. A collection of task purposes that help categorize your tasks.',
	},
	'taskPurposes.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Task Purposes. A collection of task purposes that help categorize your tasks.',
	},
	'taskPurposes.update': {
		riskLevel: 'write',
		description:
			'Update a Task Purpose. Only the attributes and relationships sent change.',
	},
	'tasks.advance': {
		riskLevel: 'destructive',
		description:
			"Advances the sequence state associated with the task to the next step in the sequence. Note that only tasks with task_type of 'sequence_step_call', 'sequence_step_email', 'sequence_step_linkedin_interact_with_post', 'sequence_step_linkedin_other', 'sequence_step_linkedin_send_connection_request', 'sequence_step_linkedin_send_message', 'sequence_step_linkedin_view_profile', 'sequence_step_sms' or 'sequence_step_task' can be advanced. Advancing a task moves the sequence on to its next step, which can send an email.",
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create a New Task. An item that requires action to complete.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Task by ID. Deleting cannot be undone.',
	},
	'tasks.deliver': {
		riskLevel: 'destructive',
		description:
			'Schedules the mailing associated with the task for delivery, if possible. Delivering a task sends its email or runs its step.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get a Task by ID. An item that requires action to complete.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Tasks. An item that requires action to complete.',
	},
	'tasks.logMeetInPerson': {
		riskLevel: 'write',
		description:
			'Marks the meet in-person task as complete with specified task disposition and purpose.',
	},
	'tasks.markComplete': {
		riskLevel: 'destructive',
		description:
			'Marks the task as complete. Completing a sequence task advances the sequence state, which can send the next email.',
	},
	'tasks.reassignOwner': {
		riskLevel: 'write',
		description: 'Reassigns the owner of a task.',
	},
	'tasks.reschedule': {
		riskLevel: 'write',
		description: 'Reschedules a task by setting a new task due time.',
	},
	'tasks.snooze': {
		riskLevel: 'write',
		description:
			"Sets the 'dueAt' value to be a day later than either now or the existing 'dueAt' value, whichever is later.",
	},
	'tasks.update': {
		riskLevel: 'write',
		description:
			'Update a Task. Only the attributes and relationships sent change.',
	},
	'tasks.updateNote': {
		riskLevel: 'write',
		description: 'Updates note of a task.',
	},
	'tasks.updateOpportunityAssociation': {
		riskLevel: 'write',
		description: 'Updates opportunity association of a task.',
	},
	'teams.create': {
		riskLevel: 'destructive',
		description: 'Create a New Team. A descriptor of a group of users.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Team by ID. Deleting cannot be undone.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get a Team by ID. A descriptor of a group of users.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'Get a Collection of Teams. A descriptor of a group of users.',
	},
	'teams.update': {
		riskLevel: 'destructive',
		description:
			'Update a Team. Only the attributes and relationships sent change.',
	},
	'templates.create': {
		riskLevel: 'write',
		description:
			'Create a New Template. A reusable template for building emails.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an Existing Template by ID. Deleting cannot be undone.',
	},
	'templates.get': {
		riskLevel: 'read',
		description:
			'Get a Template by ID. A reusable template for building emails.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Templates. A reusable template for building emails.',
	},
	'templates.update': {
		riskLevel: 'write',
		description:
			'Update a Template. Only the attributes and relationships sent change.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Create a New User. The individual that uses the application. See https://developers.outreach.io/api/common-patterns/#invite-new-users for more information on inviting new users. Creating a user invites them to Outreach by email.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get a User by ID. The individual that uses the application. See https://developers.outreach.io/api/common-patterns/#invite-new-users for more information on inviting new users.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Users. The individual that uses the application. See https://developers.outreach.io/api/common-patterns/#invite-new-users for more information on inviting new users.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Update a User. Changes a user, including their email, role, profile and locked state. Only the attributes and relationships sent change.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create a New Webhook. A configurable notification that submits external JSON-API-formatted HTTP requests whenever resources are modified. Sends Outreach events to the given URL.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Existing Webhook by ID. Deleting cannot be undone.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Get a Webhook by ID. A configurable notification that submits external JSON-API-formatted HTTP requests whenever resources are modified.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Get a Collection of Webhooks. A configurable notification that submits external JSON-API-formatted HTTP requests whenever resources are modified.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description:
			'Update a Webhook. Changes where and which Outreach events are sent. Only the attributes and relationships sent change.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof outreachEndpointsNested>;
