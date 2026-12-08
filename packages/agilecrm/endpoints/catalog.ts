// Generated with endpoints/operation-types.ts from Agile CRM's REST API README:
// one entry per operation in agilecrm-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { agilecrmSchemaEntry } from './openapi-schema';
import { createAgileCRMOperation as op } from './operations';

export const agilecrmEndpointsNested = {
	campaigns: {
		addContact: op('campaigns.addContact'),
		list: op('campaigns.list'),
		removeContact: op('campaigns.removeContact'),
	},
	companies: {
		list: op('companies.list'),
	},
	contacts: {
		addScoreByEmail: op('contacts.addScoreByEmail'),
		addTags: op('contacts.addTags'),
		addTagsByEmail: op('contacts.addTagsByEmail'),
		changeOwner: op('contacts.changeOwner'),
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		deleteNote: op('contacts.deleteNote'),
		findByEmails: op('contacts.findByEmails'),
		get: op('contacts.get'),
		getByEmail: op('contacts.getByEmail'),
		getByPhone: op('contacts.getByPhone'),
		list: op('contacts.list'),
		listDeals: op('contacts.listDeals'),
		listDocuments: op('contacts.listDocuments'),
		listEvents: op('contacts.listEvents'),
		listNotes: op('contacts.listNotes'),
		listTasks: op('contacts.listTasks'),
		removeTags: op('contacts.removeTags'),
		removeTagsByEmail: op('contacts.removeTagsByEmail'),
		search: op('contacts.search'),
		setLeadScore: op('contacts.setLeadScore'),
		setPropertyByEmail: op('contacts.setPropertyByEmail'),
		setStarValue: op('contacts.setStarValue'),
		updateProperties: op('contacts.updateProperties'),
	},
	deals: {
		addNote: op('deals.addNote'),
		create: op('deals.create'),
		createForEmail: op('deals.createForEmail'),
		delete: op('deals.delete'),
		get: op('deals.get'),
		list: op('deals.list'),
		listByMilestone: op('deals.listByMilestone'),
		listByTrack: op('deals.listByTrack'),
		listMine: op('deals.listMine'),
		listNotes: op('deals.listNotes'),
		listTrackByMilestone: op('deals.listTrackByMilestone'),
		removeContacts: op('deals.removeContacts'),
		update: op('deals.update'),
		updateNote: op('deals.updateNote'),
	},
	documents: {
		create: op('documents.create'),
		update: op('documents.update'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		list: op('events.list'),
		update: op('events.update'),
	},
	filters: {
		run: op('filters.run'),
	},
	notes: {
		addByEmail: op('notes.addByEmail'),
		create: op('notes.create'),
		deleteMany: op('notes.deleteMany'),
	},
	tasks: {
		create: op('tasks.create'),
		createForEmail: op('tasks.createForEmail'),
		delete: op('tasks.delete'),
		filter: op('tasks.filter'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		listPending: op('tasks.listPending'),
		update: op('tasks.update'),
	},
	tickets: {
		addMessage: op('tickets.addMessage'),
		create: op('tickets.create'),
		delete: op('tickets.delete'),
		list: op('tickets.list'),
		listMessages: op('tickets.listMessages'),
		listViews: op('tickets.listViews'),
	},
	tracks: {
		create: op('tracks.create'),
		delete: op('tracks.delete'),
		list: op('tracks.list'),
		update: op('tracks.update'),
	},
} as const;

export const agilecrmEndpointSchemas = {
	'campaigns.addContact': agilecrmSchemaEntry('campaigns.addContact'),
	'campaigns.list': agilecrmSchemaEntry('campaigns.list'),
	'campaigns.removeContact': agilecrmSchemaEntry('campaigns.removeContact'),
	'companies.list': agilecrmSchemaEntry('companies.list'),
	'contacts.addScoreByEmail': agilecrmSchemaEntry('contacts.addScoreByEmail'),
	'contacts.addTags': agilecrmSchemaEntry('contacts.addTags'),
	'contacts.addTagsByEmail': agilecrmSchemaEntry('contacts.addTagsByEmail'),
	'contacts.changeOwner': agilecrmSchemaEntry('contacts.changeOwner'),
	'contacts.create': agilecrmSchemaEntry('contacts.create'),
	'contacts.delete': agilecrmSchemaEntry('contacts.delete'),
	'contacts.deleteNote': agilecrmSchemaEntry('contacts.deleteNote'),
	'contacts.findByEmails': agilecrmSchemaEntry('contacts.findByEmails'),
	'contacts.get': agilecrmSchemaEntry('contacts.get'),
	'contacts.getByEmail': agilecrmSchemaEntry('contacts.getByEmail'),
	'contacts.getByPhone': agilecrmSchemaEntry('contacts.getByPhone'),
	'contacts.list': agilecrmSchemaEntry('contacts.list'),
	'contacts.listDeals': agilecrmSchemaEntry('contacts.listDeals'),
	'contacts.listDocuments': agilecrmSchemaEntry('contacts.listDocuments'),
	'contacts.listEvents': agilecrmSchemaEntry('contacts.listEvents'),
	'contacts.listNotes': agilecrmSchemaEntry('contacts.listNotes'),
	'contacts.listTasks': agilecrmSchemaEntry('contacts.listTasks'),
	'contacts.removeTags': agilecrmSchemaEntry('contacts.removeTags'),
	'contacts.removeTagsByEmail': agilecrmSchemaEntry(
		'contacts.removeTagsByEmail',
	),
	'contacts.search': agilecrmSchemaEntry('contacts.search'),
	'contacts.setLeadScore': agilecrmSchemaEntry('contacts.setLeadScore'),
	'contacts.setPropertyByEmail': agilecrmSchemaEntry(
		'contacts.setPropertyByEmail',
	),
	'contacts.setStarValue': agilecrmSchemaEntry('contacts.setStarValue'),
	'contacts.updateProperties': agilecrmSchemaEntry('contacts.updateProperties'),
	'deals.addNote': agilecrmSchemaEntry('deals.addNote'),
	'deals.create': agilecrmSchemaEntry('deals.create'),
	'deals.createForEmail': agilecrmSchemaEntry('deals.createForEmail'),
	'deals.delete': agilecrmSchemaEntry('deals.delete'),
	'deals.get': agilecrmSchemaEntry('deals.get'),
	'deals.list': agilecrmSchemaEntry('deals.list'),
	'deals.listByMilestone': agilecrmSchemaEntry('deals.listByMilestone'),
	'deals.listByTrack': agilecrmSchemaEntry('deals.listByTrack'),
	'deals.listMine': agilecrmSchemaEntry('deals.listMine'),
	'deals.listNotes': agilecrmSchemaEntry('deals.listNotes'),
	'deals.listTrackByMilestone': agilecrmSchemaEntry(
		'deals.listTrackByMilestone',
	),
	'deals.removeContacts': agilecrmSchemaEntry('deals.removeContacts'),
	'deals.update': agilecrmSchemaEntry('deals.update'),
	'deals.updateNote': agilecrmSchemaEntry('deals.updateNote'),
	'documents.create': agilecrmSchemaEntry('documents.create'),
	'documents.update': agilecrmSchemaEntry('documents.update'),
	'events.create': agilecrmSchemaEntry('events.create'),
	'events.delete': agilecrmSchemaEntry('events.delete'),
	'events.list': agilecrmSchemaEntry('events.list'),
	'events.update': agilecrmSchemaEntry('events.update'),
	'filters.run': agilecrmSchemaEntry('filters.run'),
	'notes.addByEmail': agilecrmSchemaEntry('notes.addByEmail'),
	'notes.create': agilecrmSchemaEntry('notes.create'),
	'notes.deleteMany': agilecrmSchemaEntry('notes.deleteMany'),
	'tasks.create': agilecrmSchemaEntry('tasks.create'),
	'tasks.createForEmail': agilecrmSchemaEntry('tasks.createForEmail'),
	'tasks.delete': agilecrmSchemaEntry('tasks.delete'),
	'tasks.filter': agilecrmSchemaEntry('tasks.filter'),
	'tasks.get': agilecrmSchemaEntry('tasks.get'),
	'tasks.list': agilecrmSchemaEntry('tasks.list'),
	'tasks.listPending': agilecrmSchemaEntry('tasks.listPending'),
	'tasks.update': agilecrmSchemaEntry('tasks.update'),
	'tickets.addMessage': agilecrmSchemaEntry('tickets.addMessage'),
	'tickets.create': agilecrmSchemaEntry('tickets.create'),
	'tickets.delete': agilecrmSchemaEntry('tickets.delete'),
	'tickets.list': agilecrmSchemaEntry('tickets.list'),
	'tickets.listMessages': agilecrmSchemaEntry('tickets.listMessages'),
	'tickets.listViews': agilecrmSchemaEntry('tickets.listViews'),
	'tracks.create': agilecrmSchemaEntry('tracks.create'),
	'tracks.delete': agilecrmSchemaEntry('tracks.delete'),
	'tracks.list': agilecrmSchemaEntry('tracks.list'),
	'tracks.update': agilecrmSchemaEntry('tracks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof agilecrmEndpointsNested>;

export const agilecrmEndpointMeta = {
	'campaigns.addContact': {
		riskLevel: 'destructive',
		description:
			"Adds the contact with this email address to a campaign, which starts sending the campaign's emails to that contact.",
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: 'Lists the email campaigns. Page with page_size and cursor.',
	},
	'campaigns.removeContact': {
		riskLevel: 'destructive',
		description:
			'Takes a contact off a campaign (unsubscribes it from that campaign).',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Lists companies. Page with page_size and cursor: the next-page cursor is on the last company.',
	},
	'contacts.addScoreByEmail': {
		riskLevel: 'write',
		description:
			'Adds to the lead score of the contact with this email address (a negative score lowers it) and returns the contact.',
	},
	'contacts.addTags': {
		riskLevel: 'write',
		description: 'Adds tags to a contact by id and returns the contact.',
	},
	'contacts.addTagsByEmail': {
		riskLevel: 'write',
		description: 'Adds tags to the contact with this email address.',
	},
	'contacts.changeOwner': {
		riskLevel: 'write',
		description:
			'Makes the user with this email address the owner of a contact and returns the contact.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			"Creates a contact (type PERSON, the default) or a company (type COMPANY) and returns it. Returns 406 when the plan's contact limit is reached.",
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the contact or company with this id.',
	},
	'contacts.deleteNote': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes one note of a contact.',
	},
	'contacts.findByEmails': {
		riskLevel: 'read',
		description:
			'Looks up several contacts by email address in one call; addresses that match nothing come back as null.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Returns the contact or company with this id (Agile CRM stores both as contacts). Answers with no body when the id does not exist.',
	},
	'contacts.getByEmail': {
		riskLevel: 'read',
		description:
			'Returns the contact with this email address, or no body when none matches.',
	},
	'contacts.getByPhone': {
		riskLevel: 'read',
		description:
			'Returns the contact with this phone number, or no body when none matches.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Lists the contacts of the account, ordered by creation time. Page with page_size and cursor: the next-page cursor is on the last contact; no cursor means the last page.',
	},
	'contacts.listDeals': {
		riskLevel: 'read',
		description: 'Lists the deals related to a contact.',
	},
	'contacts.listDocuments': {
		riskLevel: 'read',
		description: 'Lists the documents related to a contact.',
	},
	'contacts.listEvents': {
		riskLevel: 'read',
		description: 'Lists the events related to a contact, sorted by date.',
	},
	'contacts.listNotes': {
		riskLevel: 'read',
		description: 'Lists the notes related to a contact.',
	},
	'contacts.listTasks': {
		riskLevel: 'read',
		description: 'Lists the tasks related to a contact, latest first.',
	},
	'contacts.removeTags': {
		riskLevel: 'write',
		description:
			'Removes tags from a contact by id and returns the tags the contact still has.',
	},
	'contacts.removeTagsByEmail': {
		riskLevel: 'write',
		description: 'Removes tags from the contact with this email address.',
	},
	'contacts.search': {
		riskLevel: 'read',
		description:
			'Searches contacts (type PERSON) or companies (type COMPANY) by keyword across default fields and searchable custom fields.',
	},
	'contacts.setLeadScore': {
		riskLevel: 'write',
		description:
			'Sets the lead score of a contact by id and returns the contact.',
	},
	'contacts.setPropertyByEmail': {
		riskLevel: 'write',
		description:
			'Adds or updates one field of the contact with this email address and returns the contact.',
	},
	'contacts.setStarValue': {
		riskLevel: 'write',
		description:
			'Sets the star rating (0 to 5) of a contact by id and returns the contact.',
	},
	'contacts.updateProperties': {
		riskLevel: 'write',
		description:
			'Adds or updates fields of a contact or company by id; fields you leave out keep their values.',
	},
	'deals.addNote': {
		riskLevel: 'write',
		description:
			'Creates a note on the listed deals. Agile CRM answers with the deal, its new note in notes.',
	},
	'deals.create': {
		riskLevel: 'write',
		description:
			'Creates a deal and returns it. expected_value, name and milestone are required.',
	},
	'deals.createForEmail': {
		riskLevel: 'write',
		description:
			'Creates a deal related to the contact with this email address and returns it.',
	},
	'deals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the deal with this id.',
	},
	'deals.get': {
		riskLevel: 'read',
		description: 'Returns the deal with this id.',
	},
	'deals.list': {
		riskLevel: 'read',
		description:
			'Lists all deals, ordered by creation time. Page with page_size and cursor: the count is on the first deal, the next-page cursor on the last.',
	},
	'deals.listByMilestone': {
		riskLevel: 'read',
		description: 'Lists the deals of the default track, grouped by milestone.',
	},
	'deals.listByTrack': {
		riskLevel: 'read',
		description:
			'Lists the deals of one track. pipeline_id 0 means the default track and 1 every track. Page with page_size and cursor.',
	},
	'deals.listMine': {
		riskLevel: 'read',
		description: 'Lists the deals owned by the user whose API key is used.',
	},
	'deals.listNotes': {
		riskLevel: 'read',
		description: 'Lists the notes related to a deal.',
	},
	'deals.listTrackByMilestone': {
		riskLevel: 'read',
		description:
			'Lists the deals of one track grouped by milestone. pipeline_id 0 means the default track.',
	},
	'deals.removeContacts': {
		riskLevel: 'write',
		description:
			'Unlinks the listed contacts from a deal and returns the deal.',
	},
	'deals.update': {
		riskLevel: 'write',
		description:
			'Updates the fields you send on a deal; other fields keep their values. Returns the deal.',
	},
	'deals.updateNote': {
		riskLevel: 'write',
		description: 'Updates a deal note by id.',
	},
	'documents.create': {
		riskLevel: 'write',
		description:
			'Adds a document (a link to a file) to contacts or deals and returns it. url is required.',
	},
	'documents.update': {
		riskLevel: 'write',
		description: 'Updates a document by id and returns it.',
	},
	'events.create': {
		riskLevel: 'write',
		description: 'Creates a calendar event and returns it.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the event with this id.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'Lists the events between start and end (epoch seconds).',
	},
	'events.update': {
		riskLevel: 'write',
		description:
			'Updates an event by id and returns it. Without an id Agile CRM creates a new event.',
	},
	'filters.run': {
		riskLevel: 'read',
		description:
			'Returns the contacts, companies or deals matching filter rules (AND rules and OR rules), sorted by global_sort_key.',
	},
	'notes.addByEmail': {
		riskLevel: 'write',
		description: 'Adds a note to the contact with this email address.',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Creates a note and relates it to the listed contacts.',
	},
	'notes.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes every note in the id list.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Creates a task and returns it.',
	},
	'tasks.createForEmail': {
		riskLevel: 'write',
		description:
			'Creates a task related to the contact with this email address and returns it.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the task with this id.',
	},
	'tasks.filter': {
		riskLevel: 'read',
		description:
			'Lists tasks matching filters. criteria picks what type means: CATEGORY (EMAIL, CALL, FOLLOW_UP, MEETING, MILESTONE, SEND, TWEET, OTHER), STATUS (YET_TO_START, IN_PROGRESS, COMPLETED) or PRIORITY (HIGH, NORMAL, LOW). Page with page_size and cursor.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Returns the task with this id.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'Lists all tasks, ordered by creation time.',
	},
	'tasks.listPending': {
		riskLevel: 'read',
		description: 'Lists the pending tasks due within this many days.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description:
			'Updates the fields you send on a task; other fields keep their values. Returns the task.',
	},
	'tickets.addMessage': {
		riskLevel: 'destructive',
		description:
			'Adds a message to a ticket and returns the ticket. A PUBLIC note is a reply that Agile CRM emails to the requester; a PRIVATE note stays internal.',
	},
	'tickets.create': {
		riskLevel: 'destructive',
		description:
			'Creates a help desk ticket for a requester. Agile CRM may email the requester about it.',
	},
	'tickets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the ticket with this id.',
	},
	'tickets.list': {
		riskLevel: 'read',
		description:
			'Lists the tickets of a saved ticket view (tickets.listViews gives the ids). Page with page_size and cursor.',
	},
	'tickets.listMessages': {
		riskLevel: 'read',
		description: 'Lists the replies and internal notes of a ticket.',
	},
	'tickets.listViews': {
		riskLevel: 'read',
		description: 'Lists the saved ticket views and their ids.',
	},
	'tracks.create': {
		riskLevel: 'write',
		description:
			'Creates a deal track and returns it. Name must not be "Default"; milestones is one comma-separated string, each milestone starting with a capital letter. Needs a paid plan: on the Free plan Agile CRM answers 403 "Sorry, Your current plan does not have this option."',
	},
	'tracks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the deal track with this id.',
	},
	'tracks.list': {
		riskLevel: 'read',
		description: 'Lists the deal tracks and their milestones.',
	},
	'tracks.update': {
		riskLevel: 'write',
		description:
			'Updates a deal track by id and returns it; without an id Agile CRM creates a new track. Needs a paid plan: on the Free plan Agile CRM answers 403 "Sorry, Your current plan does not have this option."',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof agilecrmEndpointsNested>;
